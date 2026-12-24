-- CreateTable
CREATE TABLE "password_reset_tbl" (
    "password_reset_id" BIGSERIAL NOT NULL,
    "user_account_id" BIGINT NOT NULL,
    "otp_hash" VARCHAR(255) NOT NULL,
    "expires_at" TIMESTAMP(6) NOT NULL,
    "attempts" INTEGER NOT NULL DEFAULT 0,
    "last_sent_at" TIMESTAMP(6) NOT NULL,
    "verified_at" TIMESTAMP(6),
    "reset_token_hash" VARCHAR(255),
    "reset_token_expires_at" TIMESTAMP(6),
    "consumed_at" TIMESTAMP(6),
    "created_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "password_reset_tbl_pkey" PRIMARY KEY ("password_reset_id")
);

-- CreateIndex
CREATE INDEX "password_reset_tbl_user_account_id_idx" ON "password_reset_tbl"("user_account_id");

-- AddForeignKey
ALTER TABLE "password_reset_tbl" ADD CONSTRAINT "password_reset_tbl_user_account_id_fkey" FOREIGN KEY ("user_account_id") REFERENCES "user_account_tbl"("user_account_id") ON DELETE CASCADE ON UPDATE CASCADE;
