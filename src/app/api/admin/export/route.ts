import { NextResponse } from "next/server";
import { verifyAdminAccess } from "@/lib/auth/admin";
import { getPrisma } from "@/lib/db/prisma";

export const dynamic = "force-dynamic";

function csvCell(value: unknown): string {
  const raw = value === null || value === undefined ? "" : String(value);
  // Mitigate spreadsheet formula injection when opened in Excel/Sheets
  const safe = /^[=+\-@\t\r]/.test(raw) ? `'${raw}` : raw;
  if (/[",\r\n]/.test(safe)) {
    return `"${safe.replace(/"/g, '""')}"`;
  }
  return safe;
}

function toCsv(headers: string[], rows: unknown[][]): string {
  const headerLine = headers.map(csvCell).join(",");
  const bodyLines = rows.map((row) => row.map(csvCell).join(","));
  return [headerLine, ...bodyLines].join("\r\n") + "\r\n";
}

export async function GET(request: Request) {
  const denied = await verifyAdminAccess(request);
  if (denied) return denied;

  const url = new URL(request.url);
  const type = url.searchParams.get("type") ?? "quotes";

  try {
    const prisma = await getPrisma();
    const stamp = new Date().toISOString().slice(0, 10);

    if (type === "quotes") {
      const quotes = await prisma.quoteRequest.findMany({
        include: {
          matches: {
            include: { installer: { select: { name: true, slug: true } } },
            orderBy: { matchScore: "desc" },
          },
        },
        orderBy: { createdAt: "desc" },
      });

      const csv = toCsv(
        [
          "Reference",
          "Created At",
          "Status",
          "Postcode",
          "Property Type",
          "Installation Type",
          "Preferred Brand",
          "Parking",
          "Timeframe",
          "Full Name",
          "Email",
          "Phone",
          "Matched Installers",
          "Notes",
        ],
        quotes.map((q) => [
          q.referenceId,
          q.createdAt.toISOString(),
          q.status,
          q.postcode,
          q.propertyType,
          q.installationType,
          q.preferredBrand,
          q.parkingSituation,
          q.timeframe,
          q.fullName,
          q.email,
          q.phone,
          q.matches.map((m) => `${m.installer.name} (${m.matchScore})`).join("; "),
          q.projectNotes ?? "",
        ])
      );

      return new NextResponse(csv, {
        status: 200,
        headers: {
          "Content-Type": "text/csv; charset=utf-8",
          "Content-Disposition": `attachment; filename="evic-quotes-${stamp}.csv"`,
          "Cache-Control": "no-store",
        },
      });
    }

    if (type === "registrations") {
      const regs = await prisma.businessRegistration.findMany({
        orderBy: { createdAt: "desc" },
      });

      const csv = toCsv(
        [
          "Reference",
          "Created At",
          "Status",
          "Company Name",
          "Contact Name",
          "Email",
          "Phone",
          "City",
          "Postcode Areas",
          "Scheme",
          "Scheme Number",
          "OZEV",
          "Segments",
          "Website",
          "Approved Slug",
          "Review Notes",
        ],
        regs.map((r) => [
          r.referenceId,
          r.createdAt.toISOString(),
          r.status,
          r.companyName,
          r.contactName,
          r.email,
          r.phone,
          r.city,
          r.postcodeAreas,
          r.schemeMembership,
          r.schemeRegistrationNumber ?? "",
          r.ozevAuthorised,
          r.segments,
          r.websiteUrl ?? "",
          r.approvedInstallerSlug ?? "",
          r.reviewNotes ?? "",
        ])
      );

      return new NextResponse(csv, {
        status: 200,
        headers: {
          "Content-Type": "text/csv; charset=utf-8",
          "Content-Disposition": `attachment; filename="evic-registrations-${stamp}.csv"`,
          "Cache-Control": "no-store",
        },
      });
    }

    if (type === "installers") {
      const installers = await prisma.installer.findMany({
        orderBy: [{ isDemoRecord: "asc" }, { name: "asc" }],
      });

      const csv = toCsv(
        [
          "ID",
          "Slug",
          "Name",
          "Demo Record",
          "City",
          "Region",
          "Claimed",
          "Reg Checked",
          "Scheme Verified",
          "Contact Confirmed",
          "Sponsored",
          "Email",
          "Phone",
          "Website",
          "Last Updated",
        ],
        installers.map((i) => [
          i.id,
          i.slug,
          i.name,
          i.isDemoRecord ? "Yes" : "No",
          i.cityName,
          i.region,
          i.companyClaimed ? "Yes" : "No",
          i.companyRegistrationChecked ? "Yes" : "No",
          i.certificationIndependentlyVerified ? "Yes" : "No",
          i.contactDetailsConfirmed ? "Yes" : "No",
          i.isSponsored ? "Yes" : "No",
          i.emailDisplay ?? "",
          i.phoneDisplay ?? "",
          i.websiteUrl ?? "",
          i.lastUpdatedAt,
        ])
      );

      return new NextResponse(csv, {
        status: 200,
        headers: {
          "Content-Type": "text/csv; charset=utf-8",
          "Content-Disposition": `attachment; filename="evic-installers-${stamp}.csv"`,
          "Cache-Control": "no-store",
        },
      });
    }

    if (type === "contacts") {
      const contacts = await prisma.contactMessage.findMany({
        orderBy: { createdAt: "desc" },
      });

      const csv = toCsv(
        ["Reference", "Created At", "Status", "Topic", "Name", "Email", "Message"],
        contacts.map((c) => [
          c.referenceId,
          c.createdAt.toISOString(),
          c.status,
          c.topic,
          c.name,
          c.email,
          c.message,
        ])
      );

      return new NextResponse(csv, {
        status: 200,
        headers: {
          "Content-Type": "text/csv; charset=utf-8",
          "Content-Disposition": `attachment; filename="evic-contacts-${stamp}.csv"`,
          "Cache-Control": "no-store",
        },
      });
    }

    return NextResponse.json(
      { ok: false, error: "Unsupported export type." },
      { status: 400 }
    );
  } catch (error) {
    console.error("[GET /api/admin/export]", error);
    return NextResponse.json(
      { ok: false, error: "Unable to generate CSV export." },
      { status: 500 }
    );
  }
}
