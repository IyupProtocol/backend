/* eslint-disable @typescript-eslint/no-explicit-any */
import express from 'express';
import { prisma } from '../db';

const router = express.Router();

function serializeBigInt(obj: any): any {
  if (obj === null || obj === undefined) {
    return obj;
  }

  if (typeof obj === 'bigint') {
    return obj.toString();
  }

  if (Array.isArray(obj)) {
    return obj.map((item) => serializeBigInt(item));
  }

  if (typeof obj === 'object') {
    const result: any = {};
    for (const [key, value] of Object.entries(obj)) {
      result[key] = serializeBigInt(value);
    }
    return result;
  }

  return obj;
}

router.get('/', async (req, res): Promise<void> => {
  try {
    const { status = 'active' } = req.query;

    const listings = await prisma.listing.findMany({
      where: { status: status as string },
      orderBy: { createdAt: 'desc' },
      include: {
        tags: true,
        primaryMarket: {
          include: {
            priceHistory: {
              orderBy: { timestamp: 'asc' },
            },
          },
        },
        underlyingMarket: true,
      },
    });

    const serializedListings = serializeBigInt(listings).map((l: any) => ({
      id: l.listingId,
      seller: l.seller,
      price: l.price,
      tokenId: l.tokenId,
      symbol: l.symbol,
      ticker: l.ticker,
      assetName: l.assetName,
      iconSrc: l.iconSrc,
      tags: l.tags,
      primaryMarket: l.primaryMarket,
      underlyingMarket: l.underlyingMarket,
      status: l.status,
      timestampMs: l.timestampMs,
      createdAt: l.createdAt,
    }));

    res.json({
      success: true,
      data: serializedListings,
    });
  } catch (error: any) {
    console.error('Error fetching listings:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch listings',
      details: error?.message || String(error),
    });
  }
});

router.get('/:id', async (req, res): Promise<void> => {
  try {
    const { id } = req.params;

    const listing = await prisma.listing.findUnique({
      where: { listingId: id },
      include: {
        tags: true,
        primaryMarket: {
          include: {
            priceHistory: {
              orderBy: { timestamp: 'asc' },
            },
          },
        },
        underlyingMarket: true,
      },
    });

    if (!listing) {
      res.status(404).json({
        success: false,
        error: 'Listing not found',
      });
      return;
    }

    const serializedListing = serializeBigInt(listing);

    res.json({
      success: true,
      data: {
        id: serializedListing.listingId,
        seller: serializedListing.seller,
        price: serializedListing.price,
        tokenId: serializedListing.tokenId,
        symbol: serializedListing.symbol,
        ticker: serializedListing.ticker,
        assetName: serializedListing.assetName,
        iconSrc: serializedListing.iconSrc,
        status: serializedListing.status,
        timestampMs: serializedListing.timestampMs,
        createdAt: serializedListing.createdAt,
      },
    });
  } catch (error: any) {
    console.error('Error fetching listing:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch listing',
      details: error?.message || String(error),
    });
  }
});

export default router;
