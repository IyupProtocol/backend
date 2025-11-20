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
    const documents = await prisma.document.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        versions: {
          orderBy: { versionIndex: 'asc' },
        },
        auditors: true,
      },
    });

    const serializedDocuments = serializeBigInt(documents);

    res.json({
      success: true,
      data: serializedDocuments,
    });
  } catch (error: any) {
    console.error('Error fetching documents:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch documents',
      details: error?.message || String(error),
    });
  }
});

router.get('/:rwaTokenAddress', async (req, res): Promise<void> => {
  try {
    const { rwaTokenAddress } = req.params;

    const document = await prisma.document.findUnique({
      where: { rwaTokenAddress },
      include: {
        versions: {
          orderBy: { versionIndex: 'asc' },
        },
        auditors: true,
      },
    });

    if (!document) {
      res.status(404).json({
        success: false,
        error: 'Document not found',
      });
      return;
    }

    const serializedDocument = serializeBigInt(document);

    res.json({
      success: true,
      data: serializedDocument,
    });
  } catch (error: any) {
    console.error('Error fetching document:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch document',
      details: error?.message || String(error),
    });
  }
});

router.get('/:rwaTokenAddress/versions', async (req, res): Promise<void> => {
  try {
    const { rwaTokenAddress } = req.params;

    const document = await prisma.document.findUnique({
      where: { rwaTokenAddress },
      include: {
        versions: {
          orderBy: { versionIndex: 'desc' },
        },
      },
    });

    if (!document) {
      res.status(404).json({
        success: false,
        error: 'Document not found',
      });
      return;
    }

    const serializedVersions = serializeBigInt(document.versions);

    res.json({
      success: true,
      data: serializedVersions,
    });
  } catch (error: any) {
    console.error('Error fetching document versions:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch document versions',
      details: error?.message || String(error),
    });
  }
});

router.get('/:rwaTokenAddress/auditors', async (req, res): Promise<void> => {
  try {
    const { rwaTokenAddress } = req.params;

    const document = await prisma.document.findUnique({
      where: { rwaTokenAddress },
      include: {
        auditors: true,
      },
    });

    if (!document) {
      res.status(404).json({
        success: false,
        error: 'Document not found',
      });
      return;
    }

    const serializedAuditors = serializeBigInt(document.auditors);

    res.json({
      success: true,
      data: serializedAuditors,
    });
  } catch (error: any) {
    console.error('Error fetching document auditors:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch document auditors',
      details: error?.message || String(error),
    });
  }
});

export default router;
