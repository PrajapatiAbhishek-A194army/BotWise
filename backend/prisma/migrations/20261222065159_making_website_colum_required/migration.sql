/*
  Warnings:

  - Made the column `website` on table `company_tbl` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "company_tbl" ALTER COLUMN "website" SET NOT NULL;
