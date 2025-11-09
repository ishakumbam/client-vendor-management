import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

/**
 * Auto-trigger compliance checks when documents are uploaded
 */
export const triggerComplianceCheck = async (onboardingId: string) => {
  try {
    const onboarding = await prisma.onboarding.findUnique({
      where: { id: onboardingId },
      include: {
        documents: true,
        tasks: true,
      },
    });

    if (!onboarding) return;

    // Check if all required documents are uploaded
    const requiredDocTypes = ['BUSINESS_LICENSE', 'TAX_DOCUMENT'];
    const uploadedTypes = onboarding.documents.map((doc) => doc.type);
    const missingDocs = requiredDocTypes.filter((type) => !uploadedTypes.includes(type));

    if (missingDocs.length === 0) {
      // All documents uploaded, create verification task
      await prisma.task.create({
        data: {
          onboardingId,
          assignedToId: onboarding.createdById,
          title: 'Complete Document Verification',
          description: 'All required documents have been uploaded. Please verify and approve.',
          status: 'PENDING',
        },
      });

      // Create notification
      await prisma.notification.create({
        data: {
          userId: onboarding.createdById,
          type: 'TASK_ASSIGNED',
          title: 'Compliance Check Complete',
          message: 'All required documents uploaded. Verification task created.',
          link: `/onboardings/${onboardingId}`,
        },
      });
    }
  } catch (error) {
    console.error('Compliance check failed:', error);
  }
};

/**
 * Auto-reminders for pending steps
 */
export const sendReminders = async () => {
  try {
    const pendingTasks = await prisma.task.findMany({
      where: {
        status: 'PENDING',
        dueDate: {
          lte: new Date(Date.now() + 24 * 60 * 60 * 1000), // Due within 24 hours
        },
      },
      include: {
        assignedTo: true,
        onboarding: {
          include: {
            vendor: true,
          },
        },
      },
    });

    for (const task of pendingTasks) {
      await prisma.notification.create({
        data: {
          userId: task.assignedToId,
          type: 'REMINDER',
          title: 'Task Reminder',
          message: `Task "${task.title}" for ${task.onboarding.vendor.name} is due soon.`,
          link: `/onboardings/${task.onboardingId}`,
        },
      });
    }
  } catch (error) {
    console.error('Reminder sending failed:', error);
  }
};

/**
 * Auto-complete onboarding when all tasks are approved
 */
export const checkOnboardingCompletion = async (onboardingId: string) => {
  try {
    const onboarding = await prisma.onboarding.findUnique({
      where: { id: onboardingId },
      include: {
        tasks: true,
        approvals: true,
        documents: true,
      },
    });

    if (!onboarding) return;

    // Check if all tasks are completed
    const allTasksCompleted = onboarding.tasks.every(
      (task) => task.status === 'COMPLETED'
    );

    // Check if all required approvals are granted
    const allApprovalsGranted = onboarding.approvals.every(
      (approval) => approval.status === 'APPROVED'
    );

    // Check if all documents are verified
    const allDocumentsVerified = onboarding.documents.every((doc) => doc.verified);

    if (allTasksCompleted && allApprovalsGranted && allDocumentsVerified) {
      // Update onboarding status
      await prisma.onboarding.update({
        where: { id: onboardingId },
        data: {
          status: 'COMPLETED',
          progress: 100,
          completedAt: new Date(),
        },
      });

      // Create notification
      await prisma.notification.create({
        data: {
          userId: onboarding.createdById,
          type: 'TASK_COMPLETED',
          title: 'Onboarding Completed',
          message: `Onboarding for vendor has been completed successfully.`,
          link: `/onboardings/${onboardingId}`,
        },
      });
    }
  } catch (error) {
    console.error('Completion check failed:', error);
  }
};

