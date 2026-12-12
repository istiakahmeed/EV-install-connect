import fs from "node:fs";
import path from "node:path";
import { UK_CITIES } from "../src/lib/data/locations";
import { DEMO_INSTALLERS } from "../src/lib/data/installers";

function sqlStr(value: string | null | undefined): string {
  if (value === null || value === undefined) return "NULL";
  return `'${value.replace(/'/g, "''")}'`;
}

function sqlBool(value: boolean): string {
  return value ? "1" : "0";
}

function main() {
  const nowIso = new Date().toISOString();
  const lines: string[] = [
    "-- Auto-generated Cloudflare D1 / SQLite seed script for EVInstallConnect",
    "-- Apply locally:  pnpm exec cf d1 raw ev-install-connect-db --local --file prisma/seed.sql",
    "-- Apply remotely: pnpm exec cf d1 raw ev-install-connect-db --file prisma/seed.sql",
    "",
  ];

  for (const city of UK_CITIES) {
    lines.push(
      `INSERT OR REPLACE INTO "City" (` +
        `"slug","name","region","country","postcodeAreasJson","dnoName","dnoNote","h1","metaTitle","metaDescription","intro","localConsiderationsJson","customerGuidanceJson","nearbyCitySlugsJson","faqsJson","minInstallersForIndex","lastReviewedAt","createdAt","updatedAt"` +
        `) VALUES (` +
        [
          sqlStr(city.slug),
          sqlStr(city.name),
          sqlStr(city.region),
          sqlStr(city.country),
          sqlStr(JSON.stringify(city.postcodeAreas)),
          sqlStr(city.dnoName),
          sqlStr(city.dnoNote),
          sqlStr(city.h1),
          sqlStr(city.metaTitle),
          sqlStr(city.metaDescription),
          sqlStr(city.intro),
          sqlStr(JSON.stringify(city.localConsiderations)),
          sqlStr(JSON.stringify(city.customerGuidance)),
          sqlStr(JSON.stringify(city.nearbyCitySlugs)),
          sqlStr(JSON.stringify(city.faqs)),
          String(city.minInstallersForIndex),
          sqlStr(city.lastReviewedAt),
          sqlStr(nowIso),
          sqlStr(nowIso),
        ].join(", ") +
        `);`
    );
  }

  lines.push("");

  for (const inst of DEMO_INSTALLERS) {
    lines.push(
      `INSERT OR REPLACE INTO "Installer" (` +
        `"id","slug","name","isDemoRecord","monogram","shortDescription","description","citySlug","cityName","region","postcodeAreasJson","serviceAreasJson","segmentsJson","servicesJson","chargerBrandsJson","companyClaimed","companyRegistrationChecked","certificationIndependentlyVerified","contactDetailsConfirmed","lastVerifiedAt","registrationNote","websiteUrl","phoneDisplay","emailDisplay","openingHoursVerified","openingHoursSummary","isSponsored","lastUpdatedAt","createdAt","updatedAt"` +
        `) VALUES (` +
        [
          sqlStr(inst.id),
          sqlStr(inst.slug),
          sqlStr(inst.name),
          sqlBool(inst.isDemoRecord),
          sqlStr(inst.monogram),
          sqlStr(inst.shortDescription),
          sqlStr(inst.description),
          sqlStr(inst.citySlug),
          sqlStr(inst.cityName),
          sqlStr(inst.region),
          sqlStr(JSON.stringify(inst.postcodeAreas)),
          sqlStr(JSON.stringify(inst.serviceAreas)),
          sqlStr(JSON.stringify(inst.segments)),
          sqlStr(JSON.stringify(inst.services)),
          sqlStr(JSON.stringify(inst.chargerBrands)),
          sqlBool(inst.verification.companyClaimed),
          sqlBool(inst.verification.companyRegistrationChecked),
          sqlBool(inst.verification.certificationIndependentlyVerified),
          sqlBool(inst.verification.contactDetailsConfirmed),
          sqlStr(inst.verification.lastVerifiedAt),
          sqlStr(inst.registrationNote),
          sqlStr(inst.contact.websiteUrl),
          sqlStr(inst.contact.phoneDisplay),
          sqlStr(inst.contact.emailDisplay),
          sqlBool(inst.openingHours?.verified ?? false),
          sqlStr(inst.openingHours?.summary ?? null),
          sqlBool(inst.isSponsored),
          sqlStr(inst.lastUpdatedAt),
          sqlStr(nowIso),
          sqlStr(nowIso),
        ].join(", ") +
        `);`
    );

    lines.push(
      `DELETE FROM "Certification" WHERE "installerId" = ${sqlStr(inst.id)};`
    );

    inst.certifications.forEach((cert, idx) => {
      const certId = `cert-${inst.id}-${idx + 1}`;
      lines.push(
        `INSERT INTO "Certification" ("id","installerId","code","label","issuingBody","verificationState","verifiedAt") VALUES (` +
          [
            sqlStr(certId),
            sqlStr(inst.id),
            sqlStr(cert.code),
            sqlStr(cert.label),
            sqlStr(cert.issuingBody),
            sqlStr(cert.verificationState),
            sqlStr(cert.verifiedAt ?? null),
          ].join(", ") +
          `);`
      );
    });
  }

  const outPath = path.resolve(process.cwd(), "prisma/seed.sql");
  fs.writeFileSync(outPath, `${lines.join("\n")}\n`, "utf8");
  console.log(`Exported Cloudflare D1 seed SQL to ${outPath}`);
}

main();
