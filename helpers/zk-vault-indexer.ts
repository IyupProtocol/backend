/* eslint-disable @typescript-eslint/no-explicit-any */
import { SuiEvent } from '@mysten/sui/client';
import { prisma } from '../db';

/**
 * Handler for ZK Vault events
 * Processes ZKCommitmentRegistered and ZKProofVerified events
 */
export const handleZKVaultEvents = async (events: SuiEvent[], type: string) => {
  console.log(`Processing ${events.length} ${type} events`);

  for (const event of events) {
    const eventType = event.type.split('::').pop();
    const { id, timestampMs } = event;

    try {
      switch (eventType) {
        case 'ZKCommitmentRegistered':
          await handleZKCommitmentRegistered(event, id, timestampMs);
          break;
        case 'ZKProofVerified':
          await handleZKProofVerified(event, id, timestampMs);
          break;
        case 'VerifyingKeyRegistered':
          console.log('VerifyingKeyRegistered event (not indexed)');
          break;
        default:
          console.warn(`Unknown ZK vault event type: ${eventType}`);
      }
    } catch (error) {
      console.error(`Error processing ${eventType} event:`, error);
    }
  }
};

/**
 * Handle ZKCommitmentRegistered event
 * Creates a new ZK commitment record
 */
async function handleZKCommitmentRegistered(
  event: SuiEvent,
  id: any,
  timestampMs: string
) {
  const { parsedJson } = event;

  if (!parsedJson) {
    console.error('No parsed JSON in ZKCommitmentRegistered event');
    return;
  }

  const { rwa_token_address, document_commitment, blob_id, timestamp } =
    parsedJson as any;

  const commitmentHex = Array.isArray(document_commitment)
    ? Buffer.from(document_commitment).toString('hex')
    : document_commitment;

  console.log(`Creating ZK commitment for token: ${rwa_token_address}`);

  await prisma.zKCommitment.create({
    data: {
      rwaTokenAddress: rwa_token_address,
      documentCommitment: commitmentHex,
      blobId: blob_id,
      verificationCount: 0,
      txDigest: id.txDigest,
      eventSeq: id.eventSeq,
      timestampMs: BigInt(timestamp || timestampMs),
    },
  });

  console.log(`✅ ZK commitment created for ${rwa_token_address}`);
}

/**
 * Handle ZKProofVerified event
 * Records a proof verification
 */
async function handleZKProofVerified(
  event: SuiEvent,
  id: any,
  timestampMs: string
) {
  const { parsedJson } = event;

  if (!parsedJson) {
    console.error('No parsed JSON in ZKProofVerified event');
    return;
  }

  const { rwa_token_address, verifier, timestamp } = parsedJson as any;

  console.log(
    `Recording ZK proof verification for token: ${rwa_token_address} by ${verifier}`
  );

  const commitment = await prisma.zKCommitment.findUnique({
    where: { rwaTokenAddress: rwa_token_address },
  });

  if (!commitment) {
    console.error(`❌ Commitment not found for token: ${rwa_token_address}`);
    return;
  }

  await prisma.zKProofVerification.create({
    data: {
      commitmentId: commitment.id,
      verifier,
      verifiedAt: BigInt(timestamp || timestampMs),
      txDigest: id.txDigest,
      eventSeq: id.eventSeq,
    },
  });

  await prisma.zKCommitment.update({
    where: { id: commitment.id },
    data: {
      verificationCount: {
        increment: 1,
      },
      lastVerified: BigInt(timestamp || timestampMs),
    },
  });

  console.log(`✅ ZK proof verification recorded for ${rwa_token_address}`);
}
