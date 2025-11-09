import express from 'express';
import { authenticate, AuthRequest } from '../middleware/auth.middleware';
import { PrismaClient } from '@prisma/client';

const router = express.Router();
const prisma = new PrismaClient();

// Get dashboard analytics
router.get('/dashboard', authenticate, async (req: AuthRequest, res) => {
  try {
    const [
      totalOnboardings,
      pendingOnboardings,
      completedOnboardings,
      totalVendors,
      totalTasks,
      pendingTasks,
      totalDocuments,
    ] = await Promise.all([
      prisma.onboarding.count(),
      prisma.onboarding.count({ where: { status: 'PENDING' } }),
      prisma.onboarding.count({ where: { status: 'COMPLETED' } }),
      prisma.vendor.count(),
      prisma.task.count(),
      prisma.task.count({ where: { status: 'PENDING' } }),
      prisma.document.count(),
    ]);

    // Get onboarding status distribution
    const statusDistribution = await prisma.onboarding.groupBy({
      by: ['status'],
      _count: true,
    });

    // Get recent activity
    const recentOnboardings = await prisma.onboarding.findMany({
      take: 5,
      orderBy: { createdAt: 'desc' },
      include: {
        vendor: true,
      },
    });

    res.json({
      stats: {
        totalOnboardings,
        pendingOnboardings,
        completedOnboardings,
        totalVendors,
        totalTasks,
        pendingTasks,
        totalDocuments,
      },
      statusDistribution,
      recentOnboardings,
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

export default router;

