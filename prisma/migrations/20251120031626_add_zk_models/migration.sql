-- CreateTable
CREATE TABLE "ZKCommitment" (
    "id" TEXT NOT NULL,
    "rwaTokenAddress" TEXT NOT NULL,
    "documentCommitment" TEXT NOT NULL,
    "ownerHash" TEXT NOT NULL,
    "blobId" TEXT NOT NULL,
    "objectId" TEXT NOT NULL,
    "verificationCount" INTEGER NOT NULL DEFAULT 0,
    "lastVerified" BIGINT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "txDigest" TEXT NOT NULL,
    "eventSeq" TEXT NOT NULL,
    "timestampMs" BIGINT NOT NULL,

    CONSTRAINT "ZKCommitment_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ZKProofVerification" (
    "id" TEXT NOT NULL,
    "commitmentId" TEXT NOT NULL,
    "verifier" TEXT NOT NULL,
    "verifiedAt" BIGINT NOT NULL,
    "txDigest" TEXT NOT NULL,
    "eventSeq" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ZKProofVerification_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "ZKCommitment_rwaTokenAddress_key" ON "ZKCommitment"("rwaTokenAddress");

-- CreateIndex
CREATE INDEX "ZKCommitment_rwaTokenAddress_idx" ON "ZKCommitment"("rwaTokenAddress");

-- CreateIndex
CREATE INDEX "ZKCommitment_documentCommitment_idx" ON "ZKCommitment"("documentCommitment");

-- CreateIndex
CREATE UNIQUE INDEX "ZKCommitment_txDigest_eventSeq_key" ON "ZKCommitment"("txDigest", "eventSeq");

-- CreateIndex
CREATE INDEX "ZKProofVerification_commitmentId_idx" ON "ZKProofVerification"("commitmentId");

-- CreateIndex
CREATE INDEX "ZKProofVerification_verifier_idx" ON "ZKProofVerification"("verifier");

-- CreateIndex
CREATE INDEX "ZKProofVerification_verifiedAt_idx" ON "ZKProofVerification"("verifiedAt");

-- AddForeignKey
ALTER TABLE "ZKProofVerification" ADD CONSTRAINT "ZKProofVerification_commitmentId_fkey" FOREIGN KEY ("commitmentId") REFERENCES "ZKCommitment"("id") ON DELETE CASCADE ON UPDATE CASCADE;
