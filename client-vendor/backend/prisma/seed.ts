import { PrismaClient, Role, OnboardingStatus, TaskStatus, DocumentType, NotificationType } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Create users
  const adminPassword = await bcrypt.hash('admin123', 10);
  const userPassword = await bcrypt.hash('user123', 10);
  const managerPassword = await bcrypt.hash('manager123', 10);

  const admin = await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: {
      email: 'admin@example.com',
      password: adminPassword,
      firstName: 'Admin',
      lastName: 'User',
      role: Role.ADMIN,
      isActive: true,
    },
  });

  const manager = await prisma.user.upsert({
    where: { email: 'manager@example.com' },
    update: {},
    create: {
      email: 'manager@example.com',
      password: managerPassword,
      firstName: 'Manager',
      lastName: 'User',
      role: Role.MANAGER,
      isActive: true,
    },
  });

  const user = await prisma.user.upsert({
    where: { email: 'user@example.com' },
    update: {},
    create: {
      email: 'user@example.com',
      password: userPassword,
      firstName: 'Regular',
      lastName: 'User',
      role: Role.USER,
      isActive: true,
    },
  });

  console.log('✅ Users created');

  // Create vendors
  const vendor1 = await prisma.vendor.create({
    data: {
      name: 'Acme Corporation',
      email: 'contact@acme.com',
      phone: '+1-555-0100',
      address: '123 Business St, New York, NY 10001',
      taxId: 'TAX-123456',
      businessType: 'Technology',
      riskScore: 25.5,
      status: OnboardingStatus.IN_PROGRESS,
    },
  });

  const vendor2 = await prisma.vendor.create({
    data: {
      name: 'Global Services Inc',
      email: 'info@globalservices.com',
      phone: '+1-555-0200',
      address: '456 Commerce Ave, Los Angeles, CA 90001',
      taxId: 'TAX-789012',
      businessType: 'Consulting',
      riskScore: 45.0,
      status: OnboardingStatus.PENDING,
    },
  });

  const vendor3 = await prisma.vendor.create({
    data: {
      name: 'Tech Solutions Ltd',
      email: 'hello@techsolutions.com',
      phone: '+1-555-0300',
      address: '789 Innovation Blvd, San Francisco, CA 94102',
      taxId: 'TAX-345678',
      businessType: 'Software',
      riskScore: 15.0,
      status: OnboardingStatus.APPROVED,
    },
  });

  console.log('✅ Vendors created');

  // Create onboardings
  const onboarding1 = await prisma.onboarding.create({
    data: {
      vendorId: vendor1.id,
      createdById: admin.id,
      status: OnboardingStatus.IN_PROGRESS,
      progress: 60,
      workflowStep: 'document_review',
    },
  });

  const onboarding2 = await prisma.onboarding.create({
    data: {
      vendorId: vendor2.id,
      createdById: manager.id,
      status: OnboardingStatus.PENDING,
      progress: 20,
      workflowStep: 'initial_review',
    },
  });

  const onboarding3 = await prisma.onboarding.create({
    data: {
      vendorId: vendor3.id,
      createdById: admin.id,
      status: OnboardingStatus.COMPLETED,
      progress: 100,
      workflowStep: 'completed',
      completedAt: new Date(),
    },
  });

  console.log('✅ Onboardings created');

  // Create tasks
  await prisma.task.createMany({
    data: [
      {
        onboardingId: onboarding1.id,
        assignedToId: user.id,
        title: 'Review Business License',
        description: 'Verify the business license document is valid and up to date',
        status: TaskStatus.IN_PROGRESS,
        dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      },
      {
        onboardingId: onboarding1.id,
        assignedToId: manager.id,
        title: 'Verify Tax Documents',
        description: 'Check tax identification and compliance documents',
        status: TaskStatus.PENDING,
        dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
      },
      {
        onboardingId: onboarding2.id,
        assignedToId: user.id,
        title: 'Initial Vendor Assessment',
        description: 'Complete initial risk assessment and vendor profile review',
        status: TaskStatus.PENDING,
        dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
      },
    ],
  });

  console.log('✅ Tasks created');

  // Create documents
  await prisma.document.createMany({
    data: [
      {
        onboardingId: onboarding1.id,
        vendorId: vendor1.id,
        type: DocumentType.BUSINESS_LICENSE,
        fileName: 'business_license.pdf',
        filePath: '/uploads/documents/business_license_001.pdf',
        fileSize: 245760,
        mimeType: 'application/pdf',
        verified: false,
      },
      {
        onboardingId: onboarding1.id,
        vendorId: vendor1.id,
        type: DocumentType.TAX_DOCUMENT,
        fileName: 'tax_certificate.pdf',
        filePath: '/uploads/documents/tax_certificate_001.pdf',
        fileSize: 189440,
        mimeType: 'application/pdf',
        verified: true,
        verifiedBy: manager.id,
        verifiedAt: new Date(),
      },
      {
        onboardingId: onboarding3.id,
        vendorId: vendor3.id,
        type: DocumentType.CONTRACT,
        fileName: 'service_agreement.pdf',
        filePath: '/uploads/documents/service_agreement_003.pdf',
        fileSize: 512000,
        mimeType: 'application/pdf',
        verified: true,
        verifiedBy: admin.id,
        verifiedAt: new Date(),
      },
    ],
  });

  console.log('✅ Documents created');

  // Create approvals
  await prisma.approval.create({
    data: {
      onboardingId: onboarding1.id,
      approverId: manager.id,
      status: 'PENDING',
      comment: 'Awaiting final document verification',
    },
  });

  await prisma.approval.create({
    data: {
      onboardingId: onboarding3.id,
      approverId: admin.id,
      status: 'APPROVED',
      comment: 'All requirements met. Vendor approved.',
    },
  });

  console.log('✅ Approvals created');

  // Create notifications
  await prisma.notification.createMany({
    data: [
      {
        userId: user.id,
        type: NotificationType.TASK_ASSIGNED,
        title: 'New Task Assigned',
        message: 'You have been assigned to review Business License for Acme Corporation',
        link: `/onboardings/${onboarding1.id}`,
      },
      {
        userId: manager.id,
        type: NotificationType.APPROVAL_REQUIRED,
        title: 'Approval Required',
        message: 'Onboarding for Acme Corporation requires your approval',
        link: `/onboardings/${onboarding1.id}`,
      },
      {
        userId: admin.id,
        type: NotificationType.TASK_COMPLETED,
        title: 'Task Completed',
        message: 'Onboarding for Tech Solutions Ltd has been completed',
        link: `/onboardings/${onboarding3.id}`,
        read: true,
      },
    ],
  });

  console.log('✅ Notifications created');

  // Create audit logs
  await prisma.auditLog.createMany({
    data: [
      {
        userId: admin.id,
        action: 'CREATE',
        entityType: 'Onboarding',
        entityId: onboarding1.id,
        ipAddress: '192.168.1.100',
        userAgent: 'Mozilla/5.0',
      },
      {
        userId: user.id,
        action: 'UPDATE',
        entityType: 'Task',
        entityId: 'task-001',
        ipAddress: '192.168.1.101',
        userAgent: 'Mozilla/5.0',
      },
      {
        userId: manager.id,
        action: 'APPROVE',
        entityType: 'Document',
        entityId: 'doc-002',
        ipAddress: '192.168.1.102',
        userAgent: 'Mozilla/5.0',
      },
    ],
  });

  console.log('✅ Audit logs created');

  console.log('🎉 Seeding completed!');
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

