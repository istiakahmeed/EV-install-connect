-- CreateTable
CREATE TABLE "City" (
    "slug" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "region" TEXT NOT NULL,
    "country" TEXT NOT NULL,
    "postcodeAreasJson" TEXT NOT NULL,
    "dnoName" TEXT NOT NULL,
    "dnoNote" TEXT NOT NULL,
    "h1" TEXT NOT NULL,
    "metaTitle" TEXT NOT NULL,
    "metaDescription" TEXT NOT NULL,
    "intro" TEXT NOT NULL,
    "localConsiderationsJson" TEXT NOT NULL,
    "customerGuidanceJson" TEXT NOT NULL,
    "nearbyCitySlugsJson" TEXT NOT NULL,
    "faqsJson" TEXT NOT NULL,
    "minInstallersForIndex" INTEGER NOT NULL DEFAULT 2,
    "lastReviewedAt" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "Installer" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "slug" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "isDemoRecord" BOOLEAN NOT NULL DEFAULT false,
    "monogram" TEXT NOT NULL,
    "shortDescription" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "citySlug" TEXT NOT NULL,
    "cityName" TEXT NOT NULL,
    "region" TEXT NOT NULL,
    "postcodeAreasJson" TEXT NOT NULL,
    "serviceAreasJson" TEXT NOT NULL,
    "segmentsJson" TEXT NOT NULL,
    "servicesJson" TEXT NOT NULL,
    "chargerBrandsJson" TEXT NOT NULL,
    "companyClaimed" BOOLEAN NOT NULL DEFAULT false,
    "companyRegistrationChecked" BOOLEAN NOT NULL DEFAULT false,
    "certificationIndependentlyVerified" BOOLEAN NOT NULL DEFAULT false,
    "contactDetailsConfirmed" BOOLEAN NOT NULL DEFAULT false,
    "lastVerifiedAt" TEXT,
    "registrationNote" TEXT NOT NULL,
    "websiteUrl" TEXT,
    "phoneDisplay" TEXT,
    "emailDisplay" TEXT,
    "openingHoursVerified" BOOLEAN NOT NULL DEFAULT false,
    "openingHoursSummary" TEXT,
    "isSponsored" BOOLEAN NOT NULL DEFAULT false,
    "lastUpdatedAt" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "Installer_citySlug_fkey" FOREIGN KEY ("citySlug") REFERENCES "City" ("slug") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Certification" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "installerId" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "label" TEXT NOT NULL,
    "issuingBody" TEXT NOT NULL,
    "verificationState" TEXT NOT NULL,
    "verifiedAt" TEXT,
    CONSTRAINT "Certification_installerId_fkey" FOREIGN KEY ("installerId") REFERENCES "Installer" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Review" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "installerId" TEXT NOT NULL,
    "authorName" TEXT NOT NULL,
    "source" TEXT NOT NULL,
    "rating" INTEGER NOT NULL,
    "comment" TEXT NOT NULL,
    "publishedAt" TEXT NOT NULL,
    CONSTRAINT "Review_installerId_fkey" FOREIGN KEY ("installerId") REFERENCES "Installer" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "QuoteRequest" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "referenceId" TEXT NOT NULL,
    "postcode" TEXT NOT NULL,
    "postcodeArea" TEXT,
    "propertyType" TEXT NOT NULL,
    "installationType" TEXT NOT NULL,
    "preferredBrand" TEXT NOT NULL,
    "alreadyOwnsCharger" TEXT NOT NULL,
    "parkingSituation" TEXT NOT NULL,
    "timeframe" TEXT NOT NULL,
    "projectNotes" TEXT,
    "fullName" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "preferredInstallerSlug" TEXT,
    "privacyConsent" BOOLEAN NOT NULL DEFAULT true,
    "marketingOptIn" BOOLEAN NOT NULL DEFAULT false,
    "dedupeKey" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'new',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "QuoteMatch" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "quoteRequestId" TEXT NOT NULL,
    "installerId" TEXT NOT NULL,
    "matchScore" INTEGER NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "QuoteMatch_quoteRequestId_fkey" FOREIGN KEY ("quoteRequestId") REFERENCES "QuoteRequest" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "QuoteMatch_installerId_fkey" FOREIGN KEY ("installerId") REFERENCES "Installer" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "BusinessRegistration" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "referenceId" TEXT NOT NULL,
    "companyName" TEXT NOT NULL,
    "contactName" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "city" TEXT NOT NULL,
    "postcodeAreas" TEXT NOT NULL,
    "schemeMembership" TEXT NOT NULL,
    "schemeRegistrationNumber" TEXT,
    "ozevAuthorised" TEXT NOT NULL,
    "segments" TEXT NOT NULL,
    "websiteUrl" TEXT,
    "status" TEXT NOT NULL DEFAULT 'pending',
    "reviewNotes" TEXT,
    "approvedInstallerSlug" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "BusinessClaim" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "referenceId" TEXT NOT NULL,
    "installerId" TEXT,
    "installerSlug" TEXT NOT NULL,
    "claimantName" TEXT NOT NULL,
    "roleInCompany" TEXT NOT NULL,
    "businessEmail" TEXT NOT NULL,
    "verificationNote" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'pending',
    "reviewNotes" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "BusinessClaim_installerId_fkey" FOREIGN KEY ("installerId") REFERENCES "Installer" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "Installer_slug_key" ON "Installer"("slug");

-- CreateIndex
CREATE INDEX "Installer_citySlug_idx" ON "Installer"("citySlug");

-- CreateIndex
CREATE INDEX "Installer_certificationIndependentlyVerified_idx" ON "Installer"("certificationIndependentlyVerified");

-- CreateIndex
CREATE INDEX "Certification_installerId_idx" ON "Certification"("installerId");

-- CreateIndex
CREATE INDEX "Review_installerId_idx" ON "Review"("installerId");

-- CreateIndex
CREATE UNIQUE INDEX "QuoteRequest_referenceId_key" ON "QuoteRequest"("referenceId");

-- CreateIndex
CREATE INDEX "QuoteRequest_dedupeKey_createdAt_idx" ON "QuoteRequest"("dedupeKey", "createdAt");

-- CreateIndex
CREATE INDEX "QuoteRequest_status_createdAt_idx" ON "QuoteRequest"("status", "createdAt");

-- CreateIndex
CREATE INDEX "QuoteMatch_installerId_idx" ON "QuoteMatch"("installerId");

-- CreateIndex
CREATE UNIQUE INDEX "QuoteMatch_quoteRequestId_installerId_key" ON "QuoteMatch"("quoteRequestId", "installerId");

-- CreateIndex
CREATE UNIQUE INDEX "BusinessRegistration_referenceId_key" ON "BusinessRegistration"("referenceId");

-- CreateIndex
CREATE INDEX "BusinessRegistration_status_createdAt_idx" ON "BusinessRegistration"("status", "createdAt");

-- CreateIndex
CREATE UNIQUE INDEX "BusinessClaim_referenceId_key" ON "BusinessClaim"("referenceId");

-- CreateIndex
CREATE INDEX "BusinessClaim_status_createdAt_idx" ON "BusinessClaim"("status", "createdAt");

-- CreateIndex
CREATE INDEX "BusinessClaim_installerSlug_idx" ON "BusinessClaim"("installerSlug");
