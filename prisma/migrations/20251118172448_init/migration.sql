-- CreateTable
CREATE TABLE "Cursor" (
    "id" TEXT NOT NULL,
    "eventSeq" TEXT NOT NULL,
    "txDigest" TEXT NOT NULL,

    CONSTRAINT "Cursor_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Listing" (
    "id" TEXT NOT NULL,
    "listingId" TEXT NOT NULL,
    "tokenId" TEXT NOT NULL,
    "seller" TEXT NOT NULL,
    "price" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'active',
    "symbol" TEXT,
    "ticker" TEXT,
    "assetName" TEXT,
    "iconSrc" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "txDigest" TEXT NOT NULL,
    "eventSeq" TEXT NOT NULL,
    "timestampMs" BIGINT NOT NULL,

    CONSTRAINT "Listing_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Tag" (
    "id" TEXT NOT NULL,
    "listingId" TEXT NOT NULL,
    "categoryLayer" TEXT NOT NULL,
    "categorySlug" TEXT NOT NULL,
    "categoryLabel" TEXT NOT NULL,
    "tagSlug" TEXT NOT NULL,
    "tagLabel" TEXT NOT NULL,

    CONSTRAINT "Tag_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PrimaryMarket" (
    "id" TEXT NOT NULL,
    "listingId" TEXT NOT NULL,
    "symbol" TEXT NOT NULL,
    "price" TEXT NOT NULL,
    "priceChange24h" TEXT,
    "priceChangePct24h" TEXT,
    "totalHolders" INTEGER NOT NULL,
    "sharesMultiplier" TEXT NOT NULL,

    CONSTRAINT "PrimaryMarket_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PriceHistory" (
    "id" TEXT NOT NULL,
    "primaryMarketId" TEXT NOT NULL,
    "timestamp" BIGINT NOT NULL,
    "price" TEXT NOT NULL,

    CONSTRAINT "PriceHistory_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "UnderlyingMarket" (
    "id" TEXT NOT NULL,
    "listingId" TEXT NOT NULL,
    "ticker" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "priceHigh52w" TEXT NOT NULL,
    "priceLow52w" TEXT NOT NULL,
    "volume" TEXT NOT NULL,
    "marketCap" TEXT NOT NULL,

    CONSTRAINT "UnderlyingMarket_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Listing_listingId_key" ON "Listing"("listingId");

-- CreateIndex
CREATE INDEX "Listing_status_idx" ON "Listing"("status");

-- CreateIndex
CREATE INDEX "Listing_seller_idx" ON "Listing"("seller");

-- CreateIndex
CREATE INDEX "Listing_tokenId_idx" ON "Listing"("tokenId");

-- CreateIndex
CREATE INDEX "Listing_ticker_idx" ON "Listing"("ticker");

-- CreateIndex
CREATE UNIQUE INDEX "Listing_txDigest_eventSeq_key" ON "Listing"("txDigest", "eventSeq");

-- CreateIndex
CREATE INDEX "Tag_listingId_idx" ON "Tag"("listingId");

-- CreateIndex
CREATE UNIQUE INDEX "PrimaryMarket_listingId_key" ON "PrimaryMarket"("listingId");

-- CreateIndex
CREATE INDEX "PriceHistory_primaryMarketId_idx" ON "PriceHistory"("primaryMarketId");

-- CreateIndex
CREATE INDEX "PriceHistory_timestamp_idx" ON "PriceHistory"("timestamp");

-- CreateIndex
CREATE UNIQUE INDEX "UnderlyingMarket_listingId_key" ON "UnderlyingMarket"("listingId");

-- AddForeignKey
ALTER TABLE "Tag" ADD CONSTRAINT "Tag_listingId_fkey" FOREIGN KEY ("listingId") REFERENCES "Listing"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PrimaryMarket" ADD CONSTRAINT "PrimaryMarket_listingId_fkey" FOREIGN KEY ("listingId") REFERENCES "Listing"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PriceHistory" ADD CONSTRAINT "PriceHistory_primaryMarketId_fkey" FOREIGN KEY ("primaryMarketId") REFERENCES "PrimaryMarket"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UnderlyingMarket" ADD CONSTRAINT "UnderlyingMarket_listingId_fkey" FOREIGN KEY ("listingId") REFERENCES "Listing"("id") ON DELETE CASCADE ON UPDATE CASCADE;
