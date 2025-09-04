/*
  Warnings:

  - You are about to drop the column `staffId` on the `washes` table. All the data in the column will be lost.
  - You are about to drop the `bookings` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `staff` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "bookings" DROP CONSTRAINT "bookings_customerId_fkey";

-- DropForeignKey
ALTER TABLE "bookings" DROP CONSTRAINT "bookings_vehicleId_fkey";

-- DropForeignKey
ALTER TABLE "washes" DROP CONSTRAINT "washes_staffId_fkey";

-- DropIndex
DROP INDEX "washes_staffId_idx";

-- AlterTable
ALTER TABLE "washes" DROP COLUMN "staffId";

-- DropTable
DROP TABLE "bookings";

-- DropTable
DROP TABLE "staff";
