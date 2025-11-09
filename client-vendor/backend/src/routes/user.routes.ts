import express from 'express';
import { authenticate, AuthRequest } from '../middleware/auth.middleware';

const router = express.Router();

// Get user profile
router.get('/profile', authenticate, async (req: AuthRequest, res) => {
  try {
    // Placeholder - implement with Prisma
    res.json({ message: 'User profile endpoint' });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

export default router;

