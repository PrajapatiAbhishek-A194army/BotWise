/*
  Warnings:

  - Changed the type of `registration_status` on the `company_tbl` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `status` on the `company_tbl` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/

CREATE EXTENSION IF NOT EXISTS vector;
-- CreateEnum
CREATE TYPE "RegistrationStatus" AS ENUM ('Pending', 'Approved', 'Rejected');

-- CreateEnum
CREATE TYPE "CompanyStatus" AS ENUM ('Active', 'Inactive', 'Suspended');

-- CreateEnum
CREATE TYPE "UserRole" AS ENUM ('Super Admin', 'Company Admin', 'Employee');

-- CreateEnum
CREATE TYPE "UserStatus" AS ENUM ('Active', 'Inactive', 'Suspended');

-- CreateEnum
CREATE TYPE "PlanVisibility" AS ENUM ('Show', 'Hide');

-- CreateEnum
CREATE TYPE "PurchaseStatus" AS ENUM ('Active', 'Expired', 'Cancelled', 'Suspended');

-- CreateEnum
CREATE TYPE "PaymentStatus" AS ENUM ('Pending', 'Successful', 'Failed');

-- CreateEnum
CREATE TYPE "PaymentMethod" AS ENUM ('UPI', 'Cash', 'Card');

-- CreateEnum
CREATE TYPE "ChatbotStatus" AS ENUM ('Active', 'Inactive', 'Testing');

-- CreateEnum
CREATE TYPE "DocumentType" AS ENUM ('File', 'Q&A', 'Text');

-- CreateEnum
CREATE TYPE "DocumentStatus" AS ENUM ('Active', 'Inactive');

-- CreateEnum
CREATE TYPE "FileProcessingStatus" AS ENUM ('Processing', 'Processed', 'Failed');

-- CreateEnum
CREATE TYPE "FeedbackReceiverType" AS ENUM ('Chatbot', 'Employee');

-- CreateEnum
CREATE TYPE "SenderType" AS ENUM ('Customer', 'Chatbot', 'Employee');

-- CreateEnum
CREATE TYPE "UnansweredQuestionStatus" AS ENUM ('Open', 'Assigned', 'Resolved');

-- AlterTable
ALTER TABLE "company_tbl" DROP COLUMN "registration_status",
ADD COLUMN     "registration_status" "RegistrationStatus" NOT NULL,
DROP COLUMN "status",
ADD COLUMN     "status" "CompanyStatus" NOT NULL,
ALTER COLUMN "created_on" DROP DEFAULT,
ALTER COLUMN "created_on" SET DATA TYPE TIMESTAMP(6),
ALTER COLUMN "updated_on" SET DATA TYPE TIMESTAMP(6);

-- DropEnum
DROP TYPE "company_status";

-- DropEnum
DROP TYPE "registration_status";

-- CreateTable
CREATE TABLE "user_account_tbl" (
    "user_account_id" BIGINT NOT NULL,
    "company_id" BIGINT,
    "full_name" VARCHAR(100) NOT NULL,
    "email" VARCHAR(254),
    "password" VARCHAR(255) NOT NULL,
    "role" "UserRole" NOT NULL,
    "status" "UserStatus" NOT NULL,
    "created_on" TIMESTAMP(6) NOT NULL,
    "updated_on" TIMESTAMP(6) NOT NULL,

    CONSTRAINT "user_account_tbl_pkey" PRIMARY KEY ("user_account_id")
);

-- CreateTable
CREATE TABLE "subscription_master_tbl" (
    "subscription_id" BIGINT NOT NULL,
    "plan_name" VARCHAR(50) NOT NULL,
    "price" DECIMAL(10,2) NOT NULL,
    "duration" INTEGER NOT NULL,
    "description" TEXT NOT NULL,
    "visibility" "PlanVisibility" NOT NULL,
    "created_on" TIMESTAMP(6) NOT NULL,

    CONSTRAINT "subscription_master_tbl_pkey" PRIMARY KEY ("subscription_id")
);

-- CreateTable
CREATE TABLE "subscription_purchase_tbl" (
    "subscription_purchase_id" BIGINT NOT NULL,
    "subscription_id" BIGINT NOT NULL,
    "company_id" BIGINT NOT NULL,
    "start_date" DATE NOT NULL,
    "end_date" DATE NOT NULL,
    "status" "PurchaseStatus" NOT NULL,
    "created_on" TIMESTAMP(6) NOT NULL,

    CONSTRAINT "subscription_purchase_tbl_pkey" PRIMARY KEY ("subscription_purchase_id")
);

-- CreateTable
CREATE TABLE "payment_tbl" (
    "payment_id" BIGINT NOT NULL,
    "subscription_purchase_id" BIGINT NOT NULL,
    "amount" DECIMAL(10,2) NOT NULL,
    "transaction_reference" VARCHAR(80),
    "payment_date" TIMESTAMP(6) NOT NULL,
    "status" "PaymentStatus" NOT NULL,
    "transaction_method" "PaymentMethod" NOT NULL,
    "remark" VARCHAR(200),

    CONSTRAINT "payment_tbl_pkey" PRIMARY KEY ("payment_id")
);

-- CreateTable
CREATE TABLE "chatbot_master_tbl" (
    "chatbot_id" BIGINT NOT NULL,
    "company_id" BIGINT NOT NULL,
    "customize_name" VARCHAR(50) NOT NULL,
    "description" TEXT,
    "welcome_message" VARCHAR(300),
    "fallback_message" VARCHAR(300),
    "website_domain" VARCHAR(100),
    "status" "ChatbotStatus" NOT NULL,
    "created_on" TIMESTAMP(6) NOT NULL,
    "updated_on" TIMESTAMP(6) NOT NULL,

    CONSTRAINT "chatbot_master_tbl_pkey" PRIMARY KEY ("chatbot_id")
);

-- CreateTable
CREATE TABLE "document_master_tbl" (
    "document_id" BIGINT NOT NULL,
    "chatbot_id" BIGINT NOT NULL,
    "document_type" "DocumentType" NOT NULL,
    "title" VARCHAR(100) NOT NULL,
    "embedding" vector,
    "status" "DocumentStatus" NOT NULL,
    "created_on" TIMESTAMP(6) NOT NULL,
    "updated_on" TIMESTAMP(6) NOT NULL,

    CONSTRAINT "document_master_tbl_pkey" PRIMARY KEY ("document_id")
);

-- CreateTable
CREATE TABLE "document_file_tbl" (
    "document_id" BIGINT NOT NULL,
    "source_path" VARCHAR(200) NOT NULL,
    "file_name" VARCHAR(100) NOT NULL,
    "file_type" VARCHAR(20) NOT NULL,
    "file_size" BIGINT NOT NULL,
    "processing_status" "FileProcessingStatus" NOT NULL,

    CONSTRAINT "document_file_tbl_pkey" PRIMARY KEY ("document_id")
);

-- CreateTable
CREATE TABLE "document_qa_tbl" (
    "document_id" BIGINT NOT NULL,
    "question" TEXT NOT NULL,
    "answer" TEXT NOT NULL,

    CONSTRAINT "document_qa_tbl_pkey" PRIMARY KEY ("document_id")
);

-- CreateTable
CREATE TABLE "document_text_tbl" (
    "document_id" BIGINT NOT NULL,
    "content" TEXT NOT NULL,

    CONSTRAINT "document_text_tbl_pkey" PRIMARY KEY ("document_id")
);

-- CreateTable
CREATE TABLE "feedback_tbl" (
    "feedback_id" BIGINT NOT NULL,
    "receiver_type" "FeedbackReceiverType" NOT NULL,
    "receiver_id" BIGINT NOT NULL,
    "message_id" BIGINT,
    "rating" SMALLINT NOT NULL,
    "feedback_tags" VARCHAR(100),
    "created_on" TIMESTAMP(6) NOT NULL,

    CONSTRAINT "feedback_tbl_pkey" PRIMARY KEY ("feedback_id")
);

-- CreateTable
CREATE TABLE "conversation_master_tbl" (
    "conversation_id" BIGINT NOT NULL,
    "chatbot_id" BIGINT NOT NULL,
    "session_id" VARCHAR(50),
    "created_on" TIMESTAMP(6) NOT NULL,
    "updated_on" TIMESTAMP(6) NOT NULL,

    CONSTRAINT "conversation_master_tbl_pkey" PRIMARY KEY ("conversation_id")
);

-- CreateTable
CREATE TABLE "conversation_message_tbl" (
    "message_id" BIGINT NOT NULL,
    "conversation_id" BIGINT NOT NULL,
    "sender_type" "SenderType" NOT NULL,
    "sender_user_account_id" BIGINT,
    "message" TEXT NOT NULL,
    "created_on" TIMESTAMP(6) NOT NULL,

    CONSTRAINT "conversation_message_tbl_pkey" PRIMARY KEY ("message_id")
);

-- CreateTable
CREATE TABLE "unanswered_question_tbl" (
    "unanswered_question_id" BIGINT NOT NULL,
    "message_id" BIGINT NOT NULL,
    "employee_id" BIGINT,
    "response_message_id" BIGINT,
    "status" "UnansweredQuestionStatus" NOT NULL,
    "resolved_at" TIMESTAMP(6),
    "created_on" TIMESTAMP(6) NOT NULL,
    "updated_on" TIMESTAMP(6) NOT NULL,

    CONSTRAINT "unanswered_question_tbl_pkey" PRIMARY KEY ("unanswered_question_id")
);

-- CreateIndex
CREATE UNIQUE INDEX "user_account_tbl_email_key" ON "user_account_tbl"("email");

-- CreateIndex
CREATE UNIQUE INDEX "payment_tbl_subscription_purchase_id_key" ON "payment_tbl"("subscription_purchase_id");

-- CreateIndex
CREATE UNIQUE INDEX "payment_tbl_transaction_reference_key" ON "payment_tbl"("transaction_reference");

-- CreateIndex
CREATE UNIQUE INDEX "feedback_tbl_message_id_key" ON "feedback_tbl"("message_id");

-- CreateIndex
CREATE UNIQUE INDEX "conversation_master_tbl_session_id_key" ON "conversation_master_tbl"("session_id");

-- CreateIndex
CREATE UNIQUE INDEX "unanswered_question_tbl_message_id_key" ON "unanswered_question_tbl"("message_id");

-- AddForeignKey
ALTER TABLE "user_account_tbl" ADD CONSTRAINT "user_account_tbl_company_id_fkey" FOREIGN KEY ("company_id") REFERENCES "company_tbl"("company_id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "subscription_purchase_tbl" ADD CONSTRAINT "subscription_purchase_tbl_subscription_id_fkey" FOREIGN KEY ("subscription_id") REFERENCES "subscription_master_tbl"("subscription_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "subscription_purchase_tbl" ADD CONSTRAINT "subscription_purchase_tbl_company_id_fkey" FOREIGN KEY ("company_id") REFERENCES "company_tbl"("company_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "payment_tbl" ADD CONSTRAINT "payment_tbl_subscription_purchase_id_fkey" FOREIGN KEY ("subscription_purchase_id") REFERENCES "subscription_purchase_tbl"("subscription_purchase_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "chatbot_master_tbl" ADD CONSTRAINT "chatbot_master_tbl_company_id_fkey" FOREIGN KEY ("company_id") REFERENCES "company_tbl"("company_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "document_master_tbl" ADD CONSTRAINT "document_master_tbl_chatbot_id_fkey" FOREIGN KEY ("chatbot_id") REFERENCES "chatbot_master_tbl"("chatbot_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "document_file_tbl" ADD CONSTRAINT "document_file_tbl_document_id_fkey" FOREIGN KEY ("document_id") REFERENCES "document_master_tbl"("document_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "document_qa_tbl" ADD CONSTRAINT "document_qa_tbl_document_id_fkey" FOREIGN KEY ("document_id") REFERENCES "document_master_tbl"("document_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "document_text_tbl" ADD CONSTRAINT "document_text_tbl_document_id_fkey" FOREIGN KEY ("document_id") REFERENCES "document_master_tbl"("document_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "feedback_tbl" ADD CONSTRAINT "feedback_tbl_message_id_fkey" FOREIGN KEY ("message_id") REFERENCES "conversation_message_tbl"("message_id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "conversation_master_tbl" ADD CONSTRAINT "conversation_master_tbl_chatbot_id_fkey" FOREIGN KEY ("chatbot_id") REFERENCES "chatbot_master_tbl"("chatbot_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "conversation_message_tbl" ADD CONSTRAINT "conversation_message_tbl_conversation_id_fkey" FOREIGN KEY ("conversation_id") REFERENCES "conversation_master_tbl"("conversation_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "conversation_message_tbl" ADD CONSTRAINT "conversation_message_tbl_sender_user_account_id_fkey" FOREIGN KEY ("sender_user_account_id") REFERENCES "user_account_tbl"("user_account_id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "unanswered_question_tbl" ADD CONSTRAINT "unanswered_question_tbl_message_id_fkey" FOREIGN KEY ("message_id") REFERENCES "conversation_message_tbl"("message_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "unanswered_question_tbl" ADD CONSTRAINT "unanswered_question_tbl_employee_id_fkey" FOREIGN KEY ("employee_id") REFERENCES "user_account_tbl"("user_account_id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "unanswered_question_tbl" ADD CONSTRAINT "unanswered_question_tbl_response_message_id_fkey" FOREIGN KEY ("response_message_id") REFERENCES "conversation_message_tbl"("message_id") ON DELETE SET NULL ON UPDATE CASCADE;
