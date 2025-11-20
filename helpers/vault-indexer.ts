/* eslint-disable @typescript-eslint/no-explicit-any */
import { SuiEvent } from '@mysten/sui/client';
import { prisma } from '../db';

export async function handleVaultEvents(events: SuiEvent[], type: string) {
  console.log(`[Vault] Processing ${events.length} ${type} events`);

  for (const event of events) {
    try {
      const parsedJson = event.parsedJson as any;
      const txDigest = event.id.txDigest;
      const eventSeq = event.id.eventSeq;
      const timestampMs = BigInt(event.timestampMs || '0');

      if (type === 'VaultDocumentRegistered') {
        const rwaTokenAddress = String(parsedJson.rwa_token_address);
        const issuer = String(parsedJson.issuer);
        const blobId = String(parsedJson.blob_id);
        const objectId = parsedJson.object_id
          ? String(parsedJson.object_id)
          : null;
        const timestamp = BigInt(parsedJson.timestamp);

        const document = await prisma.document.create({
          data: {
            rwaTokenAddress,
            issuer,
            currentVersion: 0,
            txDigest,
            eventSeq,
            timestampMs,
          },
        });

        await prisma.documentVersion.create({
          data: {
            documentId: document.id,
            versionIndex: 0,
            blobId,
            objectId,
            fileHash: '',
            description: 'Initial version',
            timestamp,
            txDigest,
            eventSeq,
          },
        });

        console.log(
          `[Vault] Registered document for RWA token ${rwaTokenAddress}`
        );
      } else if (type === 'VaultVersionUpdated') {
        const rwaTokenAddress = String(parsedJson.rwa_token_address);
        const versionIndex = Number(parsedJson.version_index);
        const blobId = String(parsedJson.blob_id);
        const objectId = parsedJson.object_id
          ? String(parsedJson.object_id)
          : null;
        const timestamp = BigInt(parsedJson.timestamp);

        const document = await prisma.document.findUnique({
          where: { rwaTokenAddress },
        });

        if (document) {
          await prisma.document.update({
            where: { rwaTokenAddress },
            data: { currentVersion: versionIndex, updatedAt: new Date() },
          });

          await prisma.documentVersion.create({
            data: {
              documentId: document.id,
              versionIndex,
              blobId,
              objectId,
              fileHash: '',
              description: `Version ${versionIndex}`,
              timestamp,
              txDigest,
              eventSeq,
            },
          });

          console.log(
            `[Vault] Added version ${versionIndex} for RWA token ${rwaTokenAddress}`
          );
        } else {
          console.warn(
            `[Vault] Document not found for RWA token ${rwaTokenAddress}`
          );
        }
      } else if (type === 'VaultDocumentEndorsed') {
        const rwaTokenAddress = String(parsedJson.rwa_token_address);
        const auditor = String(parsedJson.auditor);
        const timestamp = BigInt(parsedJson.timestamp);

        const document = await prisma.document.findUnique({
          where: { rwaTokenAddress },
        });

        if (document) {
          await prisma.documentAuditor.create({
            data: {
              documentId: document.id,
              auditor,
              endorsedAt: timestamp,
              txDigest,
              eventSeq,
            },
          });

          console.log(
            `[Vault] Document ${rwaTokenAddress} endorsed by ${auditor}`
          );
        } else {
          console.warn(
            `[Vault] Document not found for RWA token ${rwaTokenAddress}`
          );
        }
      }
    } catch (error) {
      console.error(`[Vault] Error processing event:`, error);
    }
  }
}
