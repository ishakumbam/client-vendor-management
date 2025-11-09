import express from 'express';
import { authenticate, AuthRequest } from '../middleware/auth.middleware';
import { PrismaClient } from '@prisma/client';
import { checkOnboardingCompletion } from '../utils/workflow.util';

const router = express.Router();
const prisma = new PrismaClient();

// Get all tasks
router.get('/', authenticate, async (req: AuthRequest, res) => {
  try {
    const tasks = await prisma.task.findMany({
      include: {
        onboarding: {
          include: {
            vendor: true,
          },
        },
        assignedTo: {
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

    res.json({ tasks });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Get task by ID
router.get('/:id', authenticate, async (req: AuthRequest, res) => {
  try {
    const task = await prisma.task.findUnique({
      where: { id: req.params.id },
      include: {
        onboarding: {
          include: {
            vendor: true,
          },
        },
        assignedTo: true,
      },
    });

    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }

    res.json({ task });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Update task
router.put('/:id', authenticate, async (req: AuthRequest, res) => {
  try {
    const task = await prisma.task.update({
      where: { id: req.params.id },
      data: req.body,
      include: {
        onboarding: true,
      },
    });

    // Check if onboarding can be auto-completed when task is completed
    if (req.body.status === 'COMPLETED' && task.onboardingId) {
      await checkOnboardingCompletion(task.onboardingId);
    }

    res.json({ task });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

export default router;

