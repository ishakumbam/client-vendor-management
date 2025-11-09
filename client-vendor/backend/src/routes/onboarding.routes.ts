import express from 'express';
import { authenticate, AuthRequest } from '../middleware/auth.middleware';
import { PrismaClient } from '@prisma/client';

const router = express.Router();
const prisma = new PrismaClient();

// Get all onboardings
router.get('/', authenticate, async (req: AuthRequest, res) => {
  try {
    const onboardings = await prisma.onboarding.findMany({
      include: {
        vendor: true,
        createdBy: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
          },
        },
        tasks: true,
        documents: true,
      },
      orderBy: { createdAt: 'desc' },
    });

    res.json({ onboardings });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Get onboarding by ID
router.get('/:id', authenticate, async (req: AuthRequest, res) => {
  try {
    const onboarding = await prisma.onboarding.findUnique({
      where: { id: req.params.id },
      include: {
        vendor: true,
        createdBy: true,
        tasks: {
          include: {
            assignedTo: {
              select: {
                id: true,
                firstName: true,
                lastName: true,
                email: true,
              },
            },
          },
        },
        documents: true,
        approvals: {
          include: {
            approver: {
              select: {
                id: true,
                firstName: true,
                lastName: true,
                email: true,
              },
            },
          },
        },
      },
    });

    if (!onboarding) {
      return res.status(404).json({ error: 'Onboarding not found' });
    }

    res.json({ onboarding });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Create onboarding
router.post('/', authenticate, async (req: AuthRequest, res) => {
  try {
    const onboarding = await prisma.onboarding.create({
      data: {
        ...req.body,
        createdById: req.user!.id,
      },
      include: {
        vendor: true,
      },
    });

    res.status(201).json({ onboarding });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Update onboarding
router.put('/:id', authenticate, async (req: AuthRequest, res) => {
  try {
    const onboarding = await prisma.onboarding.update({
      where: { id: req.params.id },
      data: req.body,
      include: {
        vendor: true,
      },
    });

    res.json({ onboarding });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

export default router;

