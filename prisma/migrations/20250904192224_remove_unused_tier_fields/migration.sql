/*
  Warnings:

  - You are about to drop the column `bgColor` on the `loyalty_tiers` table. All the data in the column will be lost.
  - You are about to drop the column `color` on the `loyalty_tiers` table. All the data in the column will be lost.
  - You are about to drop the column `maxStars` on the `loyalty_tiers` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "loyalty_tiers" DROP COLUMN "bgColor",
DROP COLUMN "color",
DROP COLUMN "maxStars";
