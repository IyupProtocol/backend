-- CreateTable
CREATE TABLE "Document" (
    "id" TEXT NOT NULL,
    "rwaTokenAddress" TEXT NOT NULL,
    "issuer" TEXT NOT NULL,
    "currentVersion" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "txDigest" TEXT NOT NULL,
    "eventSeq" TEXT NOT NULL,
    "timestampMs" BIGINT NOT NULL,

    CONSTRAINT "Document_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DocumentVersion" (
    "id" TEXT NOT NULL,
    "documentId" TEXT NOT NULL,
    "versionIndex" INTEGER NOT NULL,
    "blobId" TEXT NOT NULL,
    "fileHash" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "timestamp" BIGINT NOT NULL,
    "txDigest" TEXT,
    "eventSeq" TEXT,

    CONSTRAINT "DocumentVersion_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DocumentAuditor" (
    "id" TEXT NOT NULL,
    "documentId" TEXT NOT NULL,
    "auditor" TEXT NOT NULL,
    "endorsedAt" BIGINT NOT NULL,
    "txDigest" TEXT NOT NULL,
    "eventSeq" TEXT NOT NULL,

    CONSTRAINT "DocumentAuditor_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Document_rwaTokenAddress_key" ON "Document"("rwaTokenAddress");

-- CreateIndex
CREATE INDEX "Document_rwaTokenAddress_idx" ON "Document"("rwaTokenAddress");

-- CreateIndex
CREATE INDEX "Document_issuer_idx" ON "Document"("issuer");

-- CreateIndex
CREATE UNIQUE INDEX "Document_txDigest_eventSeq_key" ON "Document"("txDigest", "eventSeq");

-- CreateIndex
CREATE INDEX "DocumentVersion_documentId_idx" ON "DocumentVersion"("documentId");

-- CreateIndex
CREATE INDEX "DocumentVersion_versionIndex_idx" ON "DocumentVersion"("versionIndex");

-- CreateIndex
CREATE INDEX "DocumentAuditor_documentId_idx" ON "DocumentAuditor"("documentId");

-- CreateIndex
CREATE INDEX "DocumentAuditor_auditor_idx" ON "DocumentAuditor"("auditor");

-- CreateIndex
CREATE UNIQUE INDEX "DocumentAuditor_documentId_auditor_key" ON "DocumentAuditor"("documentId", "auditor");

-- AddForeignKey
ALTER TABLE "DocumentVersion" ADD CONSTRAINT "DocumentVersion_documentId_fkey" FOREIGN KEY ("documentId") REFERENCES "Document"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DocumentAuditor" ADD CONSTRAINT "DocumentAuditor_documentId_fkey" FOREIGN KEY ("documentId") REFERENCES "Document"("id") ON DELETE CASCADE ON UPDATE CASCADE;
