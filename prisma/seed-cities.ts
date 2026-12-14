import "dotenv/config";
import { getPrisma } from "../src/lib/db/prisma";
import { UK_CITIES } from "../src/lib/data/locations";

/**
 * Production-safe seed script: seeds only the UK city hubs & DNO metadata.
 * Does NOT insert any fictional/demonstration installer profiles.
 */
async function main() {
  const prisma = await getPrisma();

  console.log("Seeding UK city hubs (production mode — no demo installers)...");
  for (const city of UK_CITIES) {
    await prisma.city.upsert({
      where: { slug: city.slug },
      update: {
        name: city.name,
        region: city.region,
        country: city.country,
        postcodeAreasJson: JSON.stringify(city.postcodeAreas),
        dnoName: city.dnoName,
        dnoNote: city.dnoNote,
        h1: city.h1,
        metaTitle: city.metaTitle,
        metaDescription: city.metaDescription,
        intro: city.intro,
        localConsiderationsJson: JSON.stringify(city.localConsiderations),
        customerGuidanceJson: JSON.stringify(city.customerGuidance),
        nearbyCitySlugsJson: JSON.stringify(city.nearbyCitySlugs),
        faqsJson: JSON.stringify(city.faqs),
        minInstallersForIndex: city.minInstallersForIndex,
        lastReviewedAt: city.lastReviewedAt,
      },
      create: {
        slug: city.slug,
        name: city.name,
        region: city.region,
        country: city.country,
        postcodeAreasJson: JSON.stringify(city.postcodeAreas),
        dnoName: city.dnoName,
        dnoNote: city.dnoNote,
        h1: city.h1,
        metaTitle: city.metaTitle,
        metaDescription: city.metaDescription,
        intro: city.intro,
        localConsiderationsJson: JSON.stringify(city.localConsiderations),
        customerGuidanceJson: JSON.stringify(city.customerGuidance),
        nearbyCitySlugsJson: JSON.stringify(city.nearbyCitySlugs),
        faqsJson: JSON.stringify(city.faqs),
        minInstallersForIndex: city.minInstallersForIndex,
        lastReviewedAt: city.lastReviewedAt,
      },
    });
  }

  const cityCount = await prisma.city.count();
  console.log(`Production seed complete: ${cityCount} UK cities ready.`);
  await prisma.$disconnect();
}

main().catch((err) => {
  console.error("Failed to seed UK cities:", err);
  process.exit(1);
});
