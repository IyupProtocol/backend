/* eslint-disable @typescript-eslint/no-explicit-any */
import cors from 'cors';
import express from 'express';
import listingsRouter from './routes/listings';
import documentsRouter from './routes/documents';
import zkCommitmentsRouter from './routes/zk-commitments';
import 'dotenv/config';

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', async (req, res): Promise<void> => {
  res.send({
    message: '🚀 Iyup API is functional 🚀',
    version: '1.0.0',
    endpoints: {
      listings: '/api/listings',
      documents: '/api/documents',
      zkCommitments: '/api/zk-commitments',
    },
  });
});

app.use('/api/listings', listingsRouter);
app.use('/api/documents', documentsRouter);
app.use('/api/zk-commitments', zkCommitmentsRouter);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Endpoint not found',
  });
});

app.use((err: any, req: any, res: any, _next: any) => {
  console.error('Server error:', err);
  res.status(500).json({
    success: false,
    error: 'Internal server error',
    details: err.message,
  });
});

const PORT = process.env.PORT || 8000;

app.listen(PORT, () => {
  console.log(`🚀 Iyup API Server ready`);
  console.log(`📡 Server: http://localhost:${PORT}`);
  console.log(`🏛️ Listings: http://localhost:${PORT}/api/listings`);
  console.log(`📄 Documents: http://localhost:${PORT}/api/documents`);
  console.log(`🔐 ZK Commitments: http://localhost:${PORT}/api/zk-commitments`);
});
