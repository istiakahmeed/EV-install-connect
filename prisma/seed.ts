import "dotenv/config";
import { getPrisma } from "../src/lib/db/prisma";
import { UK_CITIES } from "../src/lib/data/locations";
import { DEMO_INSTALLERS } from "../src/lib/data/installers";

async function main() {
  const prisma = await getPrisma();

  console.log("Seeding UK cities...");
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

  console.log("Seeding installers and electrical certifications...");
  for (const installer of DEMO_INSTALLERS) {
    await prisma.installer.upsert({
      where: { id: installer.id },
      update: {
        slug: installer.slug,
        name: installer.name,
        isDemoRecord: installer.isDemoRecord,
        monogram: installer.monogram,
        shortDescription: installer.shortDescription,
        description: installer.description,
        citySlug: installer.citySlug,
        cityName: installer.cityName,
        region: installer.region,
        postcodeAreasJson: JSON.stringify(installer.postcodeAreas),
        serviceAreasJson: JSON.stringify(installer.serviceAreas),
        segmentsJson: JSON.stringify(installer.segments),
        servicesJson: JSON.stringify(installer.services),
        chargerBrandsJson: JSON.stringify(installer.chargerBrands),
        companyClaimed: installer.verification.companyClaimed,
        companyRegistrationChecked:
          installer.verification.companyRegistrationChecked,
        certificationIndependentlyVerified:
          installer.verification.certificationIndependentlyVerified,
        contactDetailsConfirmed: installer.verification.contactDetailsConfirmed,
        lastVerifiedAt: installer.verification.lastVerifiedAt,
        registrationNote: installer.registrationNote,
        websiteUrl: installer.contact.websiteUrl,
        phoneDisplay: installer.contact.phoneDisplay,
        emailDisplay: installer.contact.emailDisplay,
        openingHoursVerified: installer.openingHours?.verified ?? false,
        openingHoursSummary: installer.openingHours?.summary ?? null,
        isSponsored: installer.isSponsored,
        lastUpdatedAt: installer.lastUpdatedAt,
      },
      create: {
        id: installer.id,
        slug: installer.slug,
        name: installer.name,
        isDemoRecord: installer.isDemoRecord,
        monogram: installer.monogram,
        shortDescription: installer.shortDescription,
        description: installer.description,
        citySlug: installer.citySlug,
        cityName: installer.cityName,
        region: installer.region,
        postcodeAreasJson: JSON.stringify(installer.postcodeAreas),
        serviceAreasJson: JSON.stringify(installer.serviceAreas),
        segmentsJson: JSON.stringify(installer.segments),
        servicesJson: JSON.stringify(installer.services),
        chargerBrandsJson: JSON.stringify(installer.chargerBrands),
        companyClaimed: installer.verification.companyClaimed,
        companyRegistrationChecked:
          installer.verification.companyRegistrationChecked,
        certificationIndependentlyVerified:
          installer.verification.certificationIndependentlyVerified,
        contactDetailsConfirmed: installer.verification.contactDetailsConfirmed,
        lastVerifiedAt: installer.verification.lastVerifiedAt,
        registrationNote: installer.registrationNote,
        websiteUrl: installer.contact.websiteUrl,
        phoneDisplay: installer.contact.phoneDisplay,
        emailDisplay: installer.contact.emailDisplay,
        openingHoursVerified: installer.openingHours?.verified ?? false,
        openingHoursSummary: installer.openingHours?.summary ?? null,
        isSponsored: installer.isSponsored,
        lastUpdatedAt: installer.lastUpdatedAt,
      },
    });

    await prisma.certification.deleteMany({
      where: { installerId: installer.id },
    });

    if (installer.certifications.length > 0) {
      await prisma.certification.createMany({
        data: installer.certifications.map((cert) => ({
          installerId: installer.id,
          code: cert.code,
          label: cert.label,
          issuingBody: cert.issuingBody,
          verificationState: cert.verificationState,
          verifiedAt: cert.verifiedAt ?? null,
        })),
      });
    }
  }

  const [cityCount, installerCount, certCount] = await Promise.all([
    prisma.city.count(),
    prisma.installer.count(),
    prisma.certification.count(),
  ]);

  console.log(
    `Seed complete: ${cityCount} UK cities, ${installerCount} installers, ${certCount} certifications.`
  );
  await prisma.$disconnect();
}

main().catch((err) => {
  console.error("Failed to seed database:", err);
  process.exit(1);
});
