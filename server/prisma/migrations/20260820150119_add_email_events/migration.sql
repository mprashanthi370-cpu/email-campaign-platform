/*
  Warnings:

  - The primary key for the `EmailEvent` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `ip` on the `EmailEvent` table. All the data in the column will be lost.
  - You are about to drop the column `metadata` on the `EmailEvent` table. All the data in the column will be lost.
  - You are about to drop the column `occurredAt` on the `EmailEvent` table. All the data in the column will be lost.
  - You are about to drop the column `userAgent` on the `EmailEvent` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "EmailEvent" DROP CONSTRAINT "EmailEvent_pkey",
DROP COLUMN "ip",
DROP COLUMN "metadata",
DROP COLUMN "occurredAt",
DROP COLUMN "userAgent",
ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ALTER COLUMN "id" DROP DEFAULT,
ALTER COLUMN "id" SET DATA TYPE TEXT,
ADD CONSTRAINT "EmailEvent_pkey" PRIMARY KEY ("id");
DROP SEQUENCE "EmailEvent_id_seq";
