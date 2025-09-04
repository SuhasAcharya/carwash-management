/*
  Warnings:

  - You are about to drop the `loyalty_programs` table. If the table is not empty, all the data it contains will be lost.

*/
-- AlterTable
ALTER TABLE "loyalty_tiers" ADD COLUMN     "bgColor" TEXT NOT NULL DEFAULT '#F3F4F6',
ADD COLUMN     "color" TEXT NOT NULL DEFAULT '#6B7280',
ADD COLUMN     "maxStars" INTEGER;

-- DropTable
DROP TABLE "loyalty_programs";
