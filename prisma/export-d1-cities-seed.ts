import fs from "node:fs";
import path from "node:path";
import { UK_CITIES } from "../src/lib/data/locations";

function sqlStr(value: string | null | undefined): string {
  if (value === null || value === undefined) return "NULL";
  return `'${value.replace(/'/g, "''")}'`;
}

function main() {
  const nowIso = new Date().toISOString();
  const lines: string[] = [];

  for (const city of UK_CITIES) {
    lines.push(
      `INSERT INTO "City" (` +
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
        `) ON CONFLICT("slug") DO UPDATE SET ` +
        `"name"=excluded."name","region"=excluded."region","country"=excluded."country","postcodeAreasJson"=excluded."postcodeAreasJson","dnoName"=excluded."dnoName","dnoNote"=excluded."dnoNote","h1"=excluded."h1","metaTitle"=excluded."metaTitle","metaDescription"=excluded."metaDescription","intro"=excluded."intro","localConsiderationsJson"=excluded."localConsiderationsJson","customerGuidanceJson"=excluded."customerGuidanceJson","nearbyCitySlugsJson"=excluded."nearbyCitySlugsJson","faqsJson"=excluded."faqsJson","minInstallersForIndex"=excluded."minInstallersForIndex","lastReviewedAt"=excluded."lastReviewedAt","updatedAt"=excluded."updatedAt";`
    );
  }

  const outPath = path.resolve(process.cwd(), "prisma/seed-cities.sql");
  fs.writeFileSync(outPath, `${lines.join("\n")}\n`, "utf8");
  console.log(`Exported production D1 cities seed SQL to ${outPath}`);
}

main();
