/* eslint-disable @typescript-eslint/no-explicit-any */
import { SuiEvent } from '@mysten/sui/client';
import { prisma } from '../db';
import { rwaData } from '../data/rwa.data';

const RWA_METADATA_FULL: Record<string, any> = {};
for (const item of rwaData) {
  RWA_METADATA_FULL[item.ticker] = {
    symbol: item.symbol,
    ticker: item.ticker,
    assetName: item.assetName,
    iconSrc: item.iconSrc,
    tags: item.tags,
    primaryMarket: item.primaryMarket,
    underlyingMarket: item.underlyingMarket,
  };
}

const METADATA_LIST = Object.values(RWA_METADATA_FULL);
let currentMetadataIndex = 0;

function getNextMetadata() {
  const metadata = METADATA_LIST[currentMetadataIndex];
  currentMetadataIndex = (currentMetadataIndex + 1) % METADATA_LIST.length;
  return metadata;
}

export async function handleIyupEvents(events: SuiEvent[], type: string) {
  console.log(`[Iyup] Processing ${events.length} ${type} events`);

  for (const event of events) {
    try {
      const parsedJson = event.parsedJson as any;
      const txDigest = event.id.txDigest;
      const eventSeq = event.id.eventSeq;
      const timestampMs = BigInt(event.timestampMs || '0');

      if (type === 'IyupListingCreated') {
        const listingId = String(parsedJson.id);
        const tokenId = String(parsedJson.token_id);
        const seller = String(parsedJson.seller);
        const price = String(parsedJson.price);

        const metadata = getNextMetadata();

        const listing = await prisma.listing.upsert({
          where: { listingId },
          create: {
            listingId,
            tokenId,
            seller,
            price,
            status: 'active',
            symbol: metadata.symbol,
            ticker: metadata.ticker,
            assetName: metadata.assetName,
            iconSrc: metadata.iconSrc,
            txDigest,
            eventSeq,
            timestampMs,
          },
          update: {},
        });

        if (metadata.tags && Array.isArray(metadata.tags)) {
          await Promise.all(
            metadata.tags.map((tag: any) =>
              prisma.tag.create({
                data: {
                  listingId: listing.id,
                  categoryLayer: tag.categoryLayer,
                  categorySlug: tag.categorySlug,
                  categoryLabel: tag.categoryLabel,
                  tagSlug: tag.tagSlug,
                  tagLabel: tag.tagLabel,
                },
              })
            )
          );
        }

        if (metadata.primaryMarket) {
          const primaryMarket = await prisma.primaryMarket.create({
            data: {
              listingId: listing.id,
              symbol: metadata.primaryMarket.symbol,
              price: metadata.primaryMarket.price,
              priceChange24h: metadata.primaryMarket.priceChange24h,
              priceChangePct24h: metadata.primaryMarket.priceChangePct24h,
              totalHolders: metadata.primaryMarket.totalHolders,
              sharesMultiplier: metadata.primaryMarket.sharesMultiplier,
            },
          });

          if (
            metadata.primaryMarket.priceHistory24h &&
            Array.isArray(metadata.primaryMarket.priceHistory24h)
          ) {
            await Promise.all(
              metadata.primaryMarket.priceHistory24h.map((hist: any) =>
                prisma.priceHistory.create({
                  data: {
                    primaryMarketId: primaryMarket.id,
                    timestamp: BigInt(hist.timestamp),
                    price: hist.price,
                  },
                })
              )
            );
          }
        }

        if (metadata.underlyingMarket) {
          await prisma.underlyingMarket.create({
            data: {
              listingId: listing.id,
              ticker: metadata.underlyingMarket.ticker,
              name: metadata.underlyingMarket.name,
              priceHigh52w: metadata.underlyingMarket.priceHigh52w,
              priceLow52w: metadata.underlyingMarket.priceLow52w,
              volume: metadata.underlyingMarket.volume,
              marketCap: metadata.underlyingMarket.marketCap,
            },
          });
        }

        console.log(
          `[Iyup] Created listing ${listingId} - ${metadata.assetName} (${metadata.ticker})`
        );
      } else if (type === 'IyupListingUpdated') {
        const listingId = String(parsedJson.id);
        const newPrice = String(parsedJson.price);

        await prisma.listing.update({
          where: { listingId },
          data: { price: newPrice, updatedAt: new Date() },
        });

        console.log(`[Iyup] Updated listing ${listingId} price to ${newPrice}`);
      } else if (type === 'IyupListingCancelled') {
        const listingId = String(parsedJson.id);

        await prisma.listing.update({
          where: { listingId },
          data: { status: 'cancelled', updatedAt: new Date() },
        });

        console.log(`[Iyup] Cancelled listing ${listingId}`);
      } else if (type === 'IyupListingPurchased') {
        const listingId = String(parsedJson.id);

        await prisma.listing.update({
          where: { listingId },
          data: { status: 'purchased', updatedAt: new Date() },
        });

        console.log(`[Iyup] Purchased listing ${listingId}`);
      }
    } catch (error) {
      console.error(`[Iyup] Error processing event:`, error);
    }
  }
}
