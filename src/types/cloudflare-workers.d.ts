declare module "cloudflare:workers" {
  export interface CloudflareEmailAddress {
    email: string;
    name: string;
  }

  export interface CloudflareEmailMessage {
    to?: string | CloudflareEmailAddress | Array<string | CloudflareEmailAddress>;
    cc?: string | CloudflareEmailAddress | Array<string | CloudflareEmailAddress>;
    bcc?: string | CloudflareEmailAddress | Array<string | CloudflareEmailAddress>;
    from: string | CloudflareEmailAddress;
    subject: string;
    html?: string;
    text?: string;
    replyTo?: string | CloudflareEmailAddress;
    headers?: Record<string, string>;
  }

  export interface CloudflareSendEmailBinding {
    send(
      message: CloudflareEmailMessage
    ): Promise<{ messageId?: string } | void>;
  }

  export const env: {
    DB?: unknown;
    EMAIL?: CloudflareSendEmailBinding;
    [key: string]: unknown;
  };
}
