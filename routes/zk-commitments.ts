import { Router, Request, Response } from 'express';
import { prisma } from '../db';

const router = Router();

/**
 * GET /api/zk-commitments
 * Get all ZK commitments
 */
router.get('/', async (_req: Request, res: Response) => {
  try {
    const commitments = await prisma.zKCommitment.findMany({
      orderBy: { timestampMs: 'desc' },
      include: {
        verifications: {
          orderBy: { verifiedAt: 'desc' },
        },
      },
    });

    const formatted = commitments.map((c) => ({
      id: c.id,
      rwaTokenAddress: c.rwaTokenAddress,
      documentCommitment: c.documentCommitment,
      ownerHash: c.ownerHash,
      blobId: c.blobId,
      objectId: c.objectId,
      verificationCount: c.verificationCount,
      lastVerified: c.lastVerified?.toString(),
      createdAt: c.createdAt.toISOString(),
      timestampMs: c.timestampMs.toString(),
      txDigest: c.txDigest,
      verifications: c.verifications.map((v) => ({
        verifier: v.verifier,
        verifiedAt: v.verifiedAt.toString(),
        txDigest: v.txDigest,
      })),
    }));

    res.json({
      success: true,
      data: formatted,
    });
  } catch (error) {
    console.error('Error fetching ZK commitments:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch ZK commitments',
    });
  }
});

/**
 * GET /api/zk-commitments/:tokenAddress
 * Get ZK commitment for a specific RWA token
 */
router.get('/:tokenAddress', async (req: Request, res: Response) => {
  try {
    const { tokenAddress } = req.params;

    const commitment = await prisma.zKCommitment.findUnique({
      where: { rwaTokenAddress: tokenAddress },
      include: {
        verifications: {
          orderBy: { verifiedAt: 'desc' },
        },
      },
    });

    if (!commitment) {
      return res.status(404).json({
        success: false,
        error: 'ZK commitment not found',
      });
    }

    const formatted = {
      id: commitment.id,
      rwaTokenAddress: commitment.rwaTokenAddress,
      documentCommitment: commitment.documentCommitment,
      ownerHash: commitment.ownerHash,
      blobId: commitment.blobId,
      objectId: commitment.objectId,
      verificationCount: commitment.verificationCount,
      lastVerified: commitment.lastVerified?.toString(),
      createdAt: commitment.createdAt.toISOString(),
      timestampMs: commitment.timestampMs.toString(),
      txDigest: commitment.txDigest,
      verifications: commitment.verifications.map((v) => ({
        verifier: v.verifier,
        verifiedAt: v.verifiedAt.toString(),
        txDigest: v.txDigest,
      })),
    };

    res.json({
      success: true,
      data: formatted,
    });
  } catch (error) {
    console.error('Error fetching ZK commitment:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch ZK commitment',
    });
  }
});

/**
 * GET /api/zk-commitments/:tokenAddress/verifications
 * Get all verifications for a specific ZK commitment
 */
router.get(
  '/:tokenAddress/verifications',
  async (req: Request, res: Response) => {
    try {
      const { tokenAddress } = req.params;

      const commitment = await prisma.zKCommitment.findUnique({
        where: { rwaTokenAddress: tokenAddress },
        include: {
          verifications: {
            orderBy: { verifiedAt: 'desc' },
          },
        },
      });

      if (!commitment) {
        return res.status(404).json({
          success: false,
          error: 'ZK commitment not found',
        });
      }

      const formatted = commitment.verifications.map((v) => ({
        id: v.id,
        verifier: v.verifier,
        verifiedAt: v.verifiedAt.toString(),
        txDigest: v.txDigest,
        eventSeq: v.eventSeq,
        createdAt: v.createdAt.toISOString(),
      }));

      res.json({
        success: true,
        data: formatted,
      });
    } catch (error) {
      console.error('Error fetching verifications:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to fetch verifications',
      });
    }
  }
);

export default router;
