-- AlterTable
ALTER TABLE "public"."User" ALTER COLUMN "otp" SET DEFAULT NULL;

-- CreateTable
CREATE TABLE "public"."AuthOtp" (
    "id" SERIAL NOT NULL,
    "eamil" TEXT NOT NULL,
    "otp" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "AuthOtp_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "AuthOtp_eamil_key" ON "public"."AuthOtp"("eamil");
