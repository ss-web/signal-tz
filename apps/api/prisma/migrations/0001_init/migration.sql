-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateEnum
CREATE TYPE "ScenarioType" AS ENUM ('system_error', 'log_spam', 'cpu_burn', 'db_write');

-- CreateEnum
CREATE TYPE "ScenarioStatus" AS ENUM ('ok', 'error');

-- CreateTable
CREATE TABLE "ScenarioRun" (
    "id" TEXT NOT NULL,
    "type" "ScenarioType" NOT NULL,
    "status" "ScenarioStatus" NOT NULL,
    "message" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ScenarioRun_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "ScenarioRun_type_createdAt_idx" ON "ScenarioRun"("type", "createdAt" DESC);
