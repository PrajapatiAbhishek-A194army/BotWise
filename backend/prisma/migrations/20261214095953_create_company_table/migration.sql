-- CreateEnum
CREATE TYPE "registration_status" AS ENUM ('Pending', 'Approved', 'Rejected');

-- CreateEnum
CREATE TYPE "company_status" AS ENUM ('Active', 'Inactive', 'Suspended');

-- CreateTable
CREATE TABLE "company_tbl" (
    "company_id" BIGINT NOT NULL,
    "company_name" VARCHAR(100) NOT NULL,
    "address" VARCHAR(200) NOT NULL,
    "website" VARCHAR(150),
    "contact_email" VARCHAR(254) NOT NULL,
    "contact_phone" VARCHAR(15),
    "registration_status" "registration_status" NOT NULL,
    "registration_remark" TEXT,
    "status" "company_status" NOT NULL,
    "created_on" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_on" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "company_tbl_pkey" PRIMARY KEY ("company_id")
);
