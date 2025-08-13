-- AlterTable
ALTER TABLE "public"."User" ADD COLUMN     "otp" TEXT DEFAULT NULL;

-- CreateTable
CREATE TABLE "public"."Job" (
    "id" SERIAL NOT NULL,
    "uid" TEXT NOT NULL,
    "position" TEXT NOT NULL,
    "link" TEXT NOT NULL,
    "externalId" TEXT NOT NULL,
    "company" TEXT NOT NULL,
    "location" TEXT NOT NULL,
    "postedDate" TIMESTAMP(3) NOT NULL,
    "logoUrl" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Job_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Job_link_key" ON "public"."Job"("link");

-- CreateIndex
CREATE UNIQUE INDEX "Job_externalId_key" ON "public"."Job"("externalId");
