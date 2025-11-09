import express from 'express';
import { authenticate, AuthRequest } from '../middleware/auth.middleware';
import { PrismaClient } from '@prisma/client';
import { checkOnboardingCompletion } from '../utils/workflow.util';

const router = express.Router();
const prisma = new PrismaClient();

// Get all approvals
router.get('/', authenticate, async (req: AuthRequest, res) => {
  try {
    const approvals = await prisma.approval.findMany({
      include: {
        onboarding: {
          include: {
            vendor: true,
          },
        },
        approver: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    res.json({ approvals });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Create approval
router.post('/', authenticate, async (req: AuthRequest, res) => {
  try {
    const approval = await prisma.approval.create({
      data: {
        ...req.body,
        approverId: req.user!.id,
      },
      include: {
        onboarding: true,
        approver: true,
      },
    });

    res.status(201).json({ approval });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Update approval
router.put('/:id', authenticate, async (req: AuthRequest, res) => {
  try {
    const approval = await prisma.approval.update({
      where: { id: req.params.id },
      data: req.body,
      include: {
        onboarding: true,
        approver: true,
      },
    });

    // Check if onboarding can be auto-completed when approval is granted
    if (req.body.status === 'APPROVED' && approval.onboardingId) {
      await checkOnboardingCompletion(approval.onboardingId);
    }

    res.json({ approval });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

export default router;

