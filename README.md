# Iyup Protocol Indexer

A TypeScript-based blockchain event indexer for the Iyup Protocol on Sui. This service monitors and indexes marketplace listings, document vault events, and zero-knowledge proof commitments into a PostgreSQL database, and exposes them via a REST API.

## Overview

The indexer continuously polls the Sui blockchain for events from the Iyup smart contracts and stores them in a structured database. It provides:

- **Marketplace Indexing**: Tracks RWA token listings, updates, cancellations, and purchases
- **Document Vault**: Indexes document registrations, version updates, and endorsements
- **ZK Vault**: Records zero-knowledge commitments and proof verifications
- **REST API**: Query indexed data via Express endpoints

## Architecture

The project consists of two main processes:

1. **Indexer** (`indexer.ts`): Background service that listens to blockchain events
2. **API Server** (`server.ts`): Express REST API for querying indexed data

## Prerequisites

- Node.js 20+
- pnpm 10.20.0+
- PostgreSQL database
- Access to Sui RPC endpoint

## Setup

### 1. Install dependencies

```bash
pnpm install
```

### 2. Configure environment

Copy `.env.example` to `.env` and populate:

```bash
cp .env.example .env
```

**Required environment variables:**

```bash
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/iyup"

# Network
NETWORK="testnet"  # or "mainnet"
SUI_NETWORK=testnet
SUI_RPC_URL=https://fullnode.testnet.sui.io:443

# Iyup Contract Addresses
IYUP_PACKAGE_ID="0x..."        # Main package ID
IYUP_MARKETPLACE_ID="0x..."    # Marketplace object
IYUP_REGISTRY_ID="0x..."       # Registry object
ZK_REGISTRY_ID="0x..."         # ZK vault registry
IYUP_DEPLOYER="0x..."          # Deployer address

# API Server
NODE_ENV="development"
PORT=8000
LOG_LEVEL=debug

# Indexer Performance
POLLING_INTERVAL_MS=2000      # Poll interval in milliseconds
CONCURRENCY_LIMIT=5           # Concurrent event trackers
```

### 3. Initialize database

```bash
# Generate Prisma client
pnpm db:generate

# Run migrations
pnpm db:setup:dev
```

## Usage

### Development

**Run API server with hot reload:**

```bash
pnpm dev
```

**Run indexer with hot reload:**

```bash
pnpm dev:indexer
```

**Run both concurrently** (recommended):

```bash
pnpm dev & pnpm dev:indexer
```

### Production

**Build TypeScript:**

```bash
pnpm build
```

**Run indexer:**

```bash
pnpm indexer
```

**Run API server:**

```bash
node dist/server.js
```

## API Endpoints

**Base URL:** `http://localhost:8000`

### Core Endpoints

- `GET /` - Health check and service info
- `GET /api/listings` - Query RWA token listings
- `GET /api/documents` - Query document vault records
- `GET /api/zk-commitments` - Query ZK commitments and verifications

### Response Format

All endpoints return JSON with the following structure:

```json
{
  "success": true,
  "data": [...]
}
```

Errors return:

```json
{
  "success": false,
  "error": "Error message"
}
```

## Database Management

```bash
# Open Prisma Studio (GUI)
pnpm db:studio

# Reset database (⚠️ destructive)
pnpm db:reset:dev

# Generate Prisma client after schema changes
pnpm db:generate
```

## Utility Scripts

### Sync Database to Blockchain

Reconcile database state with on-chain data:

```bash
# Dry run (preview changes)
pnpm sync:dry-run

# Sync markets only
pnpm sync:markets

# Sync resolutions only
pnpm sync:resolutions
```

### Backfill Historical Events

Reindex past events:

```bash
# Dry run
pnpm backfill:dry-run

# Execute backfill
pnpm backfill:live
```

## Indexed Events

The indexer monitors these Sui events:

### Marketplace Events

- `ListingCreated` - New RWA token listing
- `ListingUpdated` - Price or status change
- `ListingCancelled` - Seller cancellation
- `ListingPurchased` - Successful purchase

### Document Vault Events

- `DocumentRegistered` - New document registration
- `VersionUpdated` - Document version added
- `DocumentEndorsed` - Auditor endorsement

### ZK Vault Events

- `ZKCommitmentRegistered` - New ZK commitment
- `ZKProofVerified` - Proof verification
- `VerifyingKeyRegistered` - Verifying key setup (logged but not indexed)

## Data Models

Key database tables:

- **Listing** - RWA token marketplace listings with metadata
- **Tag** - Categorical tags for listings
- **PrimaryMarket** - Primary market data (price, holders, etc.)
- **UnderlyingMarket** - Traditional market data (52w high/low, volume)
- **Document** - Registered documents with versions
- **DocumentVersion** - Document version history
- **DocumentAuditor** - Auditor endorsements
- **ZKCommitment** - Zero-knowledge commitments
- **ZKProofVerification** - Proof verification records
- **Cursor** - Event polling state (for resuming indexing)

## Code Linting & Formatting

```bash
# Check linting
pnpm lint

# Fix linting issues
pnpm lint:fix

# Format code
pnpm format
```

## Troubleshooting

### Indexer not processing events

1. Check `IYUP_PACKAGE_ID` is correct
2. Verify `SUI_RPC_URL` is accessible
3. Check database connection (`DATABASE_URL`)
4. Review logs for cursor errors (may need to reset cursors in DB)

### Database connection errors

- Ensure PostgreSQL is running
- Verify `DATABASE_URL` credentials
- Run `pnpm db:generate` after schema changes

### API returns empty results

- Ensure indexer is running (`pnpm dev:indexer`)
- Check if events exist on-chain
- Verify contract addresses in `.env`

### Reset indexer state

If indexer gets stuck:

```sql
-- Connect to PostgreSQL and run:
DELETE FROM "Cursor";
```

Restart the indexer to begin from genesis.

## Project Structure

```
.
├── server.ts                 # Express API server
├── indexer.ts               # Event indexer entry point
├── config.ts                # Configuration loader
├── db.ts                    # Prisma client setup
├── sui-utils.ts             # Sui client utilities
├── helpers/
│   ├── event-filter-iyup.ts    # Event subscriptions
│   ├── iyup-indexer.ts         # Marketplace event handlers
│   ├── vault-indexer.ts        # Document vault handlers
│   └── zk-vault-indexer.ts     # ZK vault handlers
├── routes/
│   ├── listings.ts             # Listings API
│   ├── documents.ts            # Documents API
│   └── zk-commitments.ts       # ZK commitments API
├── prisma/
│   └── schema.prisma           # Database schema
└── data/
    └── rwa.data.ts              # Mock RWA metadata
```

## License

Apache-2.0
