import { siteConfig } from "@/config/site";
import type { InstallerRecord } from "@/types/installer";

export interface EmailMessage {
  to: string | string[];
  subject: string;
  text: string;
  html: string;
  replyTo?: string;
}

export interface DispatchSummary {
  channel: "cloudflare-email" | "webhook" | "log-only";
  delivered: boolean;
}

interface CloudflareEmailAddress {
  email: string;
  name: string;
}

interface CloudflareSendEmailBinding {
  send(message: {
    to: string | string[];
    from: string | CloudflareEmailAddress;
    subject: string;
    text: string;
    html: string;
    replyTo?: string;
  }): Promise<{ messageId?: string } | void>;
}

function isCloudflareWorkersRuntime(): boolean {
  return (
    typeof navigator !== "undefined" &&
    navigator.userAgent === "Cloudflare-Workers"
  );
}

async function resolveSendEmailBinding(): Promise<CloudflareSendEmailBinding | null> {
  if (!isCloudflareWorkersRuntime()) {
    return null;
  }

  try {
    const cfWorkers = (await import(
      /* webpackIgnore: true */ "cloudflare:workers"
    )) as { env?: { EMAIL?: CloudflareSendEmailBinding } };
    return cfWorkers?.env?.EMAIL ?? null;
  } catch {
    return null;
  }
}

function parseEmailFrom(): string | CloudflareEmailAddress {
  const raw =
    process.env.EMAIL_FROM?.trim() ||
    `${siteConfig.name} <noreply@evinstallconnect.com>`;
  const match = raw.match(/^\s*(.+?)\s*<([^<>]+)>\s*$/);
  if (match?.[1] && match[2]) {
    const name = match[1].trim().replace(/^["']|["']$/g, "");
    const email = match[2].trim();
    if (name && email) {
      return { email, name };
    }
    if (email) {
      return email;
    }
  }
  return raw;
}

function getAdminNotificationEmail(): string {
  return (
    process.env.ADMIN_NOTIFICATION_EMAIL?.trim() || siteConfig.contactEmail
  );
}

async function sendViaCloudflareEmail(
  binding: CloudflareSendEmailBinding,
  message: EmailMessage
): Promise<boolean> {
  try {
    const result = await binding.send({
      from: parseEmailFrom(),
      to: message.to,
      subject: message.subject,
      text: message.text,
      html: message.html,
      ...(message.replyTo ? { replyTo: message.replyTo } : {}),
    });
    console.info(
      JSON.stringify({
        event: "cloudflare_email_sent",
        messageId:
          result && typeof result === "object" && "messageId" in result
            ? result.messageId ?? null
            : null,
        subject: message.subject,
      })
    );
    return true;
  } catch (error) {
    const err = error as Error & { code?: string };
    console.error(
      JSON.stringify({
        event: "cloudflare_email_error",
        code: err?.code ?? null,
        message: err instanceof Error ? err.message : String(error),
        subject: message.subject,
      })
    );
    return false;
  }
}

async function signWebhookPayload(
  payload: string,
  secret: string
): Promise<string> {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", key, encoder.encode(payload));
  return Array.from(new Uint8Array(sig))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

async function sendViaWebhook(
  event: string,
  payload: Record<string, unknown>
): Promise<boolean> {
  const webhookUrl = process.env.NOTIFICATION_WEBHOOK_URL?.trim();
  if (!webhookUrl) return false;

  const body = JSON.stringify({
    event,
    timestamp: new Date().toISOString(),
    source: siteConfig.domain,
    payload,
  });

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    "User-Agent": "EVInstallConnect-Notifier/1.0",
  };

  const webhookSecret = process.env.NOTIFICATION_WEBHOOK_SECRET?.trim();
  if (webhookSecret) {
    headers["X-EVIC-Signature-256"] = `sha256=${await signWebhookPayload(
      body,
      webhookSecret
    )}`;
  }

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers,
      signal: AbortSignal.timeout(8_000),
      body,
    });
    if (!response.ok) {
      console.error(
        JSON.stringify({
          event: "webhook_dispatch_failed",
          status: response.status,
          notificationEvent: event,
        })
      );
      return false;
    }
    return true;
  } catch (error) {
    console.error(
      JSON.stringify({
        event: "webhook_dispatch_error",
        notificationEvent: event,
        message: error instanceof Error ? error.message : String(error),
      })
    );
    return false;
  }
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function wrapHtmlEmail(title: string, bodyHtml: string): string {
  return `<!DOCTYPE html>
<html lang="en-GB">
<body style="margin:0;padding:24px;background:#FAFDFC;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#051919;">
  <div style="max-width:600px;margin:0 auto;background:#FFFFFF;border:1px solid #D7ECE7;border-radius:16px;overflow:hidden;">
    <div style="background:#051919;padding:20px 24px;color:#FFFFFF;">
      <p style="margin:0;font-size:12px;letter-spacing:0.06em;text-transform:uppercase;color:#56DFCF;font-weight:700;">${escapeHtml(siteConfig.name)}</p>
      <h1 style="margin:6px 0 0;font-size:20px;line-height:1.25;color:#FFFFFF;">${escapeHtml(title)}</h1>
    </div>
    <div style="padding:24px;font-size:14px;line-height:1.6;color:#123030;">
      ${bodyHtml}
    </div>
    <div style="padding:16px 24px;background:#F2FAF7;border-top:1px solid #D7ECE7;font-size:12px;color:#4F6A6A;">
      Sent by ${escapeHtml(siteConfig.name)} (${escapeHtml(siteConfig.domain)})
    </div>
  </div>
</body>
</html>`;
}

export async function dispatchQuoteNotifications(params: {
  referenceId: string;
  postcode: string;
  propertyType: string;
  installationType: string;
  preferredBrand: string;
  timeframe: string;
  fullName: string;
  email: string;
  phone: string;
  projectNotes?: string | null;
  matchedInstallers: Array<{ installer: InstallerRecord; score: number }>;
}): Promise<DispatchSummary> {
  const emailBinding = await resolveSendEmailBinding();
  const hasWebhook = Boolean(process.env.NOTIFICATION_WEBHOOK_URL?.trim());

  if (siteConfig.isDemoMode) {
    console.info(
      JSON.stringify({
        event: "notification_skipped_demo_mode",
        type: "quote_request",
        referenceId: params.referenceId,
        matchedCount: params.matchedInstallers.length,
      })
    );
    return { channel: "log-only", delivered: false };
  }

  const matchedListText =
    params.matchedInstallers.length > 0
      ? params.matchedInstallers
          .map(
            ({ installer, score }) =>
              `- ${installer.name} (${installer.cityName}, score ${score})`
          )
          .join("\n")
      : "None automatically matched yet (manual review required).";

  const tasks: Array<Promise<boolean>> = [];

  if (emailBinding) {
    // 1. Admin ops alert
    tasks.push(
      sendViaCloudflareEmail(emailBinding, {
        to: getAdminNotificationEmail(),
        replyTo: params.email,
        subject: `[Quote ${params.referenceId}] ${params.postcode} — ${params.installationType}`,
        text: [
          `New EV charger quote enquiry (${params.referenceId})`,
          `Customer: ${params.fullName} (${params.email}, ${params.phone})`,
          `Postcode: ${params.postcode}`,
          `Property: ${params.propertyType}`,
          `Installation: ${params.installationType}`,
          `Brand preference: ${params.preferredBrand}`,
          `Timeframe: ${params.timeframe}`,
          params.projectNotes ? `Notes: ${params.projectNotes}` : "",
          "",
          `Matched installers:\n${matchedListText}`,
          "",
          `Review in admin console: ${siteConfig.domain}/admin`,
        ]
          .filter(Boolean)
          .join("\n"),
        html: wrapHtmlEmail(
          `New Quote Request (${params.referenceId})`,
          `<p><strong>Customer:</strong> ${escapeHtml(params.fullName)} (${escapeHtml(params.email)}, ${escapeHtml(params.phone)})</p>
           <p><strong>Postcode:</strong> ${escapeHtml(params.postcode)} &middot; <strong>Property:</strong> ${escapeHtml(params.propertyType)}</p>
           <p><strong>Installation:</strong> ${escapeHtml(params.installationType)} &middot; <strong>Brand:</strong> ${escapeHtml(params.preferredBrand)} &middot; <strong>Timeframe:</strong> ${escapeHtml(params.timeframe)}</p>
           ${params.projectNotes ? `<p><strong>Notes:</strong> ${escapeHtml(params.projectNotes)}</p>` : ""}
           <p><strong>Matched Installers:</strong><br/>${params.matchedInstallers.length > 0 ? params.matchedInstallers.map(({ installer }) => escapeHtml(`${installer.name} (${installer.cityName})`)).join("<br/>") : "Manual review required"}</p>`
        ),
      })
    );

    // 2. Customer receipt confirmation
    tasks.push(
      sendViaCloudflareEmail(emailBinding, {
        to: params.email,
        replyTo: siteConfig.contactEmail,
        subject: `Your EV charger quote request (${params.referenceId})`,
        text: [
          `Hi ${params.fullName},`,
          "",
          `We have received your UK EV charger installation quote request (${params.referenceId}) for postcode ${params.postcode}.`,
          "",
          params.matchedInstallers.length > 0
            ? `Matched local installers (up to 3 max):\n${matchedListText}`
            : "Our operations team is reviewing local UK contractors covering your postcode.",
          "",
          "If you did not submit this enquiry or would like to update your request, reply to this email.",
          "",
          `— ${siteConfig.name}`,
        ].join("\n"),
        html: wrapHtmlEmail(
          "Quote request confirmed",
          `<p>Hi ${escapeHtml(params.fullName)},</p>
           <p>We have received your UK EV charger quote request (<strong>${escapeHtml(params.referenceId)}</strong>) for postcode <strong>${escapeHtml(params.postcode)}</strong>.</p>
           ${params.matchedInstallers.length > 0 ? `<p><strong>Matched local installers (max 3):</strong></p><ul>${params.matchedInstallers.map(({ installer }) => `<li><strong>${escapeHtml(installer.name)}</strong> — ${escapeHtml(installer.cityName)}</li>`).join("")}</ul>` : "<p>Our team is reviewing local contractors covering your postcode area.</p>"}
           <p style="font-size:12px;color:#4F6A6A;">We never sell your details to call centres or unrelated third parties.</p>`
        ),
      })
    );

    // 3. Lead dispatch to matched non-demo live installers with confirmed email
    for (const { installer } of params.matchedInstallers) {
      if (!installer.isDemoRecord && installer.contact.emailDisplay) {
        tasks.push(
          sendViaCloudflareEmail(emailBinding, {
            to: installer.contact.emailDisplay,
            replyTo: params.email,
            subject: `New EV charger installation lead (${params.postcode}) — ${params.referenceId}`,
            text: [
              `Hello ${installer.name},`,
              "",
              `A customer in ${params.postcode} requested an installation quote via ${siteConfig.name} (Reference ${params.referenceId}).`,
              `Customer: ${params.fullName}`,
              `Email: ${params.email}`,
              `Phone: ${params.phone}`,
              `Installation: ${params.installationType} (${params.propertyType})`,
              `Preferred brand: ${params.preferredBrand}`,
              `Timeframe: ${params.timeframe}`,
              params.projectNotes ? `Project notes: ${params.projectNotes}` : "",
            ]
              .filter(Boolean)
              .join("\n"),
            html: wrapHtmlEmail(
              `New Lead in ${params.postcode}`,
              `<p>Hello ${escapeHtml(installer.name)},</p>
               <p>A customer in <strong>${escapeHtml(params.postcode)}</strong> requested a quote through ${escapeHtml(siteConfig.name)} (Ref: <strong>${escapeHtml(params.referenceId)}</strong>).</p>
               <p><strong>Name:</strong> ${escapeHtml(params.fullName)}<br/><strong>Email:</strong> ${escapeHtml(params.email)}<br/><strong>Phone:</strong> ${escapeHtml(params.phone)}</p>
               <p><strong>Scope:</strong> ${escapeHtml(params.installationType)} (${escapeHtml(params.propertyType)}) &middot; <strong>Brand:</strong> ${escapeHtml(params.preferredBrand)} &middot; <strong>Timeframe:</strong> ${escapeHtml(params.timeframe)}</p>
               ${params.projectNotes ? `<p><strong>Notes:</strong> ${escapeHtml(params.projectNotes)}</p>` : ""}`
            ),
          })
        );
      }
    }
  }

  if (hasWebhook) {
    tasks.push(
      sendViaWebhook("quote.created", {
        referenceId: params.referenceId,
        postcode: params.postcode,
        propertyType: params.propertyType,
        installationType: params.installationType,
        preferredBrand: params.preferredBrand,
        timeframe: params.timeframe,
        matchedSlugs: params.matchedInstallers.map((m) => m.installer.slug),
      })
    );
  }

  if (tasks.length === 0) {
    console.info(
      JSON.stringify({
        event: "notification_log_only",
        type: "quote_request",
        referenceId: params.referenceId,
      })
    );
    return { channel: "log-only", delivered: false };
  }

  const results = await Promise.allSettled(tasks);
  const delivered = results.some(
    (r) => r.status === "fulfilled" && r.value === true
  );
  return {
    channel: emailBinding ? "cloudflare-email" : "webhook",
    delivered,
  };
}

export async function dispatchAdminAlert(params: {
  event: "registration.created" | "claim.created" | "contact.created";
  referenceId: string;
  subject: string;
  summaryLines: string[];
  replyTo: string;
  recipientConfirmation?: {
    to: string;
    name: string;
    subject: string;
    message: string;
  };
}): Promise<DispatchSummary> {
  const emailBinding = await resolveSendEmailBinding();
  const hasWebhook = Boolean(process.env.NOTIFICATION_WEBHOOK_URL?.trim());

  if (siteConfig.isDemoMode) {
    console.info(
      JSON.stringify({
        event: "notification_skipped_demo_mode",
        type: params.event,
        referenceId: params.referenceId,
      })
    );
    return { channel: "log-only", delivered: false };
  }

  const tasks: Array<Promise<boolean>> = [];

  if (emailBinding) {
    tasks.push(
      sendViaCloudflareEmail(emailBinding, {
        to: getAdminNotificationEmail(),
        replyTo: params.replyTo,
        subject: params.subject,
        text: [
          ...params.summaryLines,
          "",
          `Review in admin console: ${siteConfig.domain}/admin`,
        ].join("\n"),
        html: wrapHtmlEmail(
          params.subject,
          params.summaryLines
            .map((line) => `<p style="margin:0 0 8px;">${escapeHtml(line)}</p>`)
            .join("") +
            `<p style="margin-top:16px;"><a href="${escapeHtml(siteConfig.domain)}/admin" style="color:#088F8B;font-weight:700;">Open Admin Console &rarr;</a></p>`
        ),
      })
    );

    if (params.recipientConfirmation) {
      const rc = params.recipientConfirmation;
      tasks.push(
        sendViaCloudflareEmail(emailBinding, {
          to: rc.to,
          replyTo: siteConfig.contactEmail,
          subject: rc.subject,
          text: `Hi ${rc.name},\n\n${rc.message}\n\nReference: ${params.referenceId}\n\n— ${siteConfig.name}`,
          html: wrapHtmlEmail(
            rc.subject,
            `<p>Hi ${escapeHtml(rc.name)},</p><p>${escapeHtml(rc.message)}</p><p><strong>Reference:</strong> ${escapeHtml(params.referenceId)}</p>`
          ),
        })
      );
    }
  }

  if (hasWebhook) {
    tasks.push(
      sendViaWebhook(params.event, {
        referenceId: params.referenceId,
        subject: params.subject,
        summary: params.summaryLines,
      })
    );
  }

  if (tasks.length === 0) {
    console.info(
      JSON.stringify({
        event: "notification_log_only",
        type: params.event,
        referenceId: params.referenceId,
      })
    );
    return { channel: "log-only", delivered: false };
  }

  const results = await Promise.allSettled(tasks);
  const delivered = results.some(
    (r) => r.status === "fulfilled" && r.value === true
  );
  return {
    channel: emailBinding ? "cloudflare-email" : "webhook",
    delivered,
  };
}
