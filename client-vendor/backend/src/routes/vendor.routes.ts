import express from 'express';
import { authenticate, authorize, AuthRequest } from '../middleware/auth.middleware';
import { PrismaClient } from '@prisma/client';

const router = express.Router();
const prisma = new PrismaClient();

// Get all vendors
router.get('/', authenticate, async (req: AuthRequest, res) => {
  try {
    const vendors = await prisma.vendor.findMany({
      include: {
        onboardings: {
          select: {
            id: true,
            status: true,
            progress: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    res.json({ vendors });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Get vendor by ID
router.get('/:id', authenticate, async (req: AuthRequest, res) => {
  try {
    const vendor = await prisma.vendor.findUnique({
      where: { id: req.params.id },
      include: {
        onboardings: true,
        documents: true,
      },
    });

    if (!vendor) {
      return res.status(404).json({ error: 'Vendor not found' });
    }

    res.json({ vendor });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Create vendor
router.post('/', authenticate, authorize('ADMIN', 'MANAGER'), async (req: AuthRequest, res) => {
  try {
    const vendor = await prisma.vendor.create({
      data: req.body,
    });

    res.status(201).json({ vendor });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Update vendor
router.put('/:id', authenticate, authorize('ADMIN', 'MANAGER'), async (req: AuthRequest, res) => {
  try {
    const vendor = await prisma.vendor.update({
      where: { id: req.params.id },
      data: req.body,
    });

    res.json({ vendor });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

export default router;

