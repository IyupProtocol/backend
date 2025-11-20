import { handleIyupEvents } from './iyup-indexer';
import { handleVaultEvents } from './vault-indexer';
import { handleZKVaultEvents } from './zk-vault-indexer';

const PACKAGE_ID = process.env.IYUP_PACKAGE_ID || '';

export const iyupEventSubscriptions = [
  {
    type: 'IyupListingCreated',
    filter: { MoveEventType: `${PACKAGE_ID}::marketplace::ListingCreated` },
    callback: handleIyupEvents,
  },
  {
    type: 'IyupListingUpdated',
    filter: { MoveEventType: `${PACKAGE_ID}::marketplace::ListingUpdated` },
    callback: handleIyupEvents,
  },
  {
    type: 'IyupListingCancelled',
    filter: { MoveEventType: `${PACKAGE_ID}::marketplace::ListingCancelled` },
    callback: handleIyupEvents,
  },
  {
    type: 'IyupListingPurchased',
    filter: { MoveEventType: `${PACKAGE_ID}::marketplace::ListingPurchased` },
    callback: handleIyupEvents,
  },

  {
    type: 'VaultDocumentRegistered',
    filter: { MoveEventType: `${PACKAGE_ID}::vault::DocumentRegistered` },
    callback: handleVaultEvents,
  },
  {
    type: 'VaultVersionUpdated',
    filter: { MoveEventType: `${PACKAGE_ID}::vault::VersionUpdated` },
    callback: handleVaultEvents,
  },
  {
    type: 'VaultDocumentEndorsed',
    filter: { MoveEventType: `${PACKAGE_ID}::vault::DocumentEndorsed` },
    callback: handleVaultEvents,
  },

  {
    type: 'ZKCommitmentRegistered',
    filter: {
      MoveEventType: `${PACKAGE_ID}::zk_vault::ZKCommitmentRegistered`,
    },
    callback: handleZKVaultEvents,
  },
  {
    type: 'ZKProofVerified',
    filter: { MoveEventType: `${PACKAGE_ID}::zk_vault::ZKProofVerified` },
    callback: handleZKVaultEvents,
  },
  {
    type: 'VerifyingKeyRegistered',
    filter: {
      MoveEventType: `${PACKAGE_ID}::zk_vault::VerifyingKeyRegistered`,
    },
    callback: handleZKVaultEvents,
  },
];
