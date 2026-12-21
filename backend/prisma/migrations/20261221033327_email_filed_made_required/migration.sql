/*
  Warnings:

  - Made the column `email` on table `user_account_tbl` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "user_account_tbl" ALTER COLUMN "email" SET NOT NULL;
