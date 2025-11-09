import express from 'express';
import multer from 'multer';
import { authenticate, AuthRequest } from '../middleware/auth.middleware';
import { PrismaClient } from '@prisma/client';
import path from 'path';
import fs from 'fs';
import { triggerComplianceCheck, checkOnboardingCompletion } from '../utils/workflow.util';

const router = express.Router();
const prisma = new PrismaClient();

// Configure multer for file uploads
const uploadDir = process.env.UPLOAD_DIR || './uploads';
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  },
});

const upload = multer({
  storage,
  limits: {
    fileSize: parseInt(process.env.MAX_FILE_SIZE || '10485760'), // 10MB default
  },
});

// Upload document
router.post('/upload', authenticate, upload.single('file'), async (req: AuthRequest, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const { onboardingId, vendorId, type } = req.body;

    // Validate onboardingId exists if provided
    if (onboardingId) {
      const onboarding = await prisma.onboarding.findUnique({
        where: { id: onboardingId },
      });
      if (!onboarding) {
        return res.status(400).json({ error: 'Invalid onboarding ID. Onboarding not found.' });
      }
    }

    // Validate vendorId exists ONLY if provided (it's optional)
    // Only validate if vendorId is not empty string
    if (vendorId && vendorId.trim() !== '') {
      const vendor = await prisma.vendor.findUnique({
        where: { id: vendorId },
      });
      if (!vendor) {
        return res.status(400).json({ 
          error: `Invalid vendor ID "${vendorId}". Vendor not found. Leave Vendor ID empty if you don't have one, or use: vendor-test-001` 
        });
      }
    }

    // onboardingId is required in the schema, so we must have a valid one
    if (!onboardingId) {
      return res.status(400).json({ 
        error: 'Onboarding ID is required. Please provide a valid onboarding ID.' 
      });
    }

    // Create document data
    const documentData: any = {
      onboardingId, // Required field
      fileName: req.file.originalname,
      filePath: req.file.path,
      fileSize: req.file.size,
      mimeType: req.file.mimetype,
      type,
      // OCR data placeholder - integrate with OCR service
      ocrData: {
        status: 'pending',
        message: 'OCR processing will be implemented',
      },
    };

    // vendorId is optional, only add if provided and valid
    if (vendorId) {
      documentData.vendorId = vendorId;
    }

    const document = await prisma.document.create({
      data: documentData,
    });

    // Auto-trigger compliance check when document is uploaded
    if (onboardingId) {
      await triggerComplianceCheck(onboardingId);
      await checkOnboardingCompletion(onboardingId);
    }

    res.status(201).json({ document });
  } catch (error: any) {
    console.error('Document upload error:', error);
    if (error.code === 'P2003') {
      return res.status(400).json({ 
        error: 'Invalid reference. The onboarding ID or vendor ID does not exist.' 
      });
    }
    res.status(500).json({ error: error.message || 'Failed to upload document' });
  }
});

// Get all documents
router.get('/', authenticate, async (req: AuthRequest, res) => {
  try {
    const documents = await prisma.document.findMany({
      include: {
        onboarding: true,
        vendor: true,
      },
      orderBy: { createdAt: 'desc' },
    });

    res.json({ documents });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Get document by ID
router.get('/:id', authenticate, async (req: AuthRequest, res) => {
  try {
    const document = await prisma.document.findUnique({
      where: { id: req.params.id },
      include: {
        onboarding: true,
        vendor: true,
      },
    });

    if (!document) {
      return res.status(404).json({ error: 'Document not found' });
    }

    res.json({ document });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Verify document
router.post('/:id/verify', authenticate, async (req: AuthRequest, res) => {
  try {
    const document = await prisma.document.update({
      where: { id: req.params.id },
      data: {
        verified: true,
        verifiedBy: req.user!.id,
        verifiedAt: new Date(),
      },
      include: {
        onboarding: true,
      },
    });

    // Check if onboarding can be auto-completed
    if (document.onboardingId) {
      await checkOnboardingCompletion(document.onboardingId);
    }

    res.json({ document });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

export default router;

