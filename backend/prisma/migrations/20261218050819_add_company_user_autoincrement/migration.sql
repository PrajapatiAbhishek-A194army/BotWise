-- AlterTable
CREATE SEQUENCE company_tbl_company_id_seq;
ALTER TABLE "company_tbl" ALTER COLUMN "company_id" SET DEFAULT nextval('company_tbl_company_id_seq');
ALTER SEQUENCE company_tbl_company_id_seq OWNED BY "company_tbl"."company_id";

-- AlterTable
CREATE SEQUENCE user_account_tbl_user_account_id_seq;
ALTER TABLE "user_account_tbl" ALTER COLUMN "user_account_id" SET DEFAULT nextval('user_account_tbl_user_account_id_seq');
ALTER SEQUENCE user_account_tbl_user_account_id_seq OWNED BY "user_account_tbl"."user_account_id";
