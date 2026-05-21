-- Initial CalcLoop schema. Generated to match prisma/schema.prisma for Supabase PostgreSQL.
CREATE TYPE "Role" AS ENUM ('STUDENT', 'ADMIN');
CREATE TYPE "CalculatorCategory" AS ENUM ('SCIENTIFIC', 'ENGINEERING');
CREATE TYPE "InventoryCondition" AS ENUM ('NEW', 'EXCELLENT', 'GOOD', 'SERVICE_DUE', 'RETIRED');
CREATE TYPE "RentalStatus" AS ENUM ('RESERVED', 'ACTIVE', 'EXTENDED', 'DUE_SOON', 'LATE', 'RETURNED', 'CANCELLED');
CREATE TYPE "PaymentStatus" AS ENUM ('PENDING', 'PAID', 'FAILED', 'REFUNDED');
CREATE TYPE "NotificationType" AS ENUM ('OTP', 'RESERVATION', 'DUE_ALERT', 'RETURN_REMINDER', 'PAYMENT', 'SYSTEM');

CREATE TABLE "User" (
  "id" TEXT NOT NULL,
  "name" TEXT NOT NULL,
  "email" TEXT NOT NULL,
  "university" TEXT NOT NULL DEFAULT 'MS Ramaiah University',
  "role" "Role" NOT NULL DEFAULT 'STUDENT',
  "phone" TEXT,
  "studentId" TEXT,
  "emailVerifiedAt" TIMESTAMP(3),
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "Calculator" (
  "id" TEXT NOT NULL,
  "slug" TEXT NOT NULL,
  "name" TEXT NOT NULL,
  "brand" TEXT NOT NULL,
  "category" "CalculatorCategory" NOT NULL,
  "heroImage" TEXT NOT NULL,
  "description" TEXT NOT NULL,
  "specifications" JSONB NOT NULL,
  "hourlyRate" INTEGER NOT NULL,
  "dailyRate" INTEGER NOT NULL,
  "weeklyRate" INTEGER NOT NULL,
  "deposit" INTEGER NOT NULL,
  "popularity" INTEGER NOT NULL DEFAULT 0,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "Calculator_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "InventoryItem" (
  "id" TEXT NOT NULL,
  "assetTag" TEXT NOT NULL,
  "calculatorId" TEXT NOT NULL,
  "condition" "InventoryCondition" NOT NULL DEFAULT 'EXCELLENT',
  "isAvailable" BOOLEAN NOT NULL DEFAULT true,
  "campus" TEXT NOT NULL DEFAULT 'MS Ramaiah University',
  "lastServiced" TIMESTAMP(3),
  CONSTRAINT "InventoryItem_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "Rental" (
  "id" TEXT NOT NULL,
  "userId" TEXT NOT NULL,
  "calculatorId" TEXT NOT NULL,
  "inventoryItemId" TEXT,
  "status" "RentalStatus" NOT NULL DEFAULT 'RESERVED',
  "unit" TEXT NOT NULL,
  "duration" INTEGER NOT NULL,
  "startAt" TIMESTAMP(3) NOT NULL,
  "dueAt" TIMESTAMP(3) NOT NULL,
  "returnedAt" TIMESTAMP(3),
  "baseAmount" INTEGER NOT NULL,
  "depositAmount" INTEGER NOT NULL,
  "lateFeeAmount" INTEGER NOT NULL DEFAULT 0,
  "pickupQr" TEXT,
  "returnQr" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "Rental_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "Payment" (
  "id" TEXT NOT NULL,
  "userId" TEXT NOT NULL,
  "rentalId" TEXT,
  "provider" TEXT NOT NULL DEFAULT 'mock',
  "status" "PaymentStatus" NOT NULL DEFAULT 'PENDING',
  "amount" INTEGER NOT NULL,
  "currency" TEXT NOT NULL DEFAULT 'INR',
  "kind" TEXT NOT NULL,
  "reference" TEXT NOT NULL,
  "metadata" JSONB,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "Payment_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "OtpVerification" (
  "id" TEXT NOT NULL,
  "email" TEXT NOT NULL,
  "codeHash" TEXT NOT NULL,
  "expiresAt" TIMESTAMP(3) NOT NULL,
  "consumed" BOOLEAN NOT NULL DEFAULT false,
  "attempts" INTEGER NOT NULL DEFAULT 0,
  "ipHash" TEXT,
  "userId" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "OtpVerification_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "Notification" (
  "id" TEXT NOT NULL,
  "userId" TEXT NOT NULL,
  "type" "NotificationType" NOT NULL,
  "title" TEXT NOT NULL,
  "body" TEXT NOT NULL,
  "readAt" TIMESTAMP(3),
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "Notification_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "QrTransaction" (
  "id" TEXT NOT NULL,
  "rentalId" TEXT NOT NULL,
  "inventoryItemId" TEXT,
  "action" TEXT NOT NULL,
  "payload" TEXT NOT NULL,
  "scannedBy" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "QrTransaction_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "AnalyticsEvent" (
  "id" TEXT NOT NULL,
  "name" TEXT NOT NULL,
  "value" INTEGER NOT NULL DEFAULT 1,
  "metadata" JSONB,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "AnalyticsEvent_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "User_email_key" ON "User"("email");
CREATE UNIQUE INDEX "Calculator_slug_key" ON "Calculator"("slug");
CREATE UNIQUE INDEX "InventoryItem_assetTag_key" ON "InventoryItem"("assetTag");
CREATE UNIQUE INDEX "Payment_reference_key" ON "Payment"("reference");
CREATE INDEX "User_role_idx" ON "User"("role");
CREATE INDEX "User_university_idx" ON "User"("university");
CREATE INDEX "Calculator_category_idx" ON "Calculator"("category");
CREATE INDEX "Calculator_popularity_idx" ON "Calculator"("popularity");
CREATE INDEX "InventoryItem_calculatorId_isAvailable_idx" ON "InventoryItem"("calculatorId", "isAvailable");
CREATE INDEX "InventoryItem_campus_idx" ON "InventoryItem"("campus");
CREATE INDEX "Rental_userId_status_idx" ON "Rental"("userId", "status");
CREATE INDEX "Rental_calculatorId_startAt_dueAt_idx" ON "Rental"("calculatorId", "startAt", "dueAt");
CREATE INDEX "Rental_status_dueAt_idx" ON "Rental"("status", "dueAt");
CREATE INDEX "Payment_status_idx" ON "Payment"("status");
CREATE INDEX "OtpVerification_email_consumed_idx" ON "OtpVerification"("email", "consumed");
CREATE INDEX "OtpVerification_expiresAt_idx" ON "OtpVerification"("expiresAt");
CREATE INDEX "Notification_userId_readAt_idx" ON "Notification"("userId", "readAt");
CREATE INDEX "QrTransaction_rentalId_action_idx" ON "QrTransaction"("rentalId", "action");
CREATE INDEX "AnalyticsEvent_name_createdAt_idx" ON "AnalyticsEvent"("name", "createdAt");

ALTER TABLE "InventoryItem" ADD CONSTRAINT "InventoryItem_calculatorId_fkey" FOREIGN KEY ("calculatorId") REFERENCES "Calculator"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "Rental" ADD CONSTRAINT "Rental_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "Rental" ADD CONSTRAINT "Rental_calculatorId_fkey" FOREIGN KEY ("calculatorId") REFERENCES "Calculator"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "Rental" ADD CONSTRAINT "Rental_inventoryItemId_fkey" FOREIGN KEY ("inventoryItemId") REFERENCES "InventoryItem"("id") ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE "Payment" ADD CONSTRAINT "Payment_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "Payment" ADD CONSTRAINT "Payment_rentalId_fkey" FOREIGN KEY ("rentalId") REFERENCES "Rental"("id") ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE "OtpVerification" ADD CONSTRAINT "OtpVerification_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE "Notification" ADD CONSTRAINT "Notification_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "QrTransaction" ADD CONSTRAINT "QrTransaction_rentalId_fkey" FOREIGN KEY ("rentalId") REFERENCES "Rental"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "QrTransaction" ADD CONSTRAINT "QrTransaction_inventoryItemId_fkey" FOREIGN KEY ("inventoryItemId") REFERENCES "InventoryItem"("id") ON DELETE SET NULL ON UPDATE CASCADE;
