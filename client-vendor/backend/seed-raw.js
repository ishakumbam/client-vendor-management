const { Client } = require('pg');
const bcrypt = require('bcryptjs');

const client = new Client({
  host: 'localhost',
  port: 5432,
  database: 'onboarding_db',
  user: 'onboarding_user',
  password: 'onboarding_pass',
});

async function seed() {
  try {
    await client.connect();
    console.log('🌱 Seeding database...');

    // Hash passwords
    const adminPassword = await bcrypt.hash('admin123', 10);
    const managerPassword = await bcrypt.hash('manager123', 10);
    const userPassword = await bcrypt.hash('user123', 10);

    // Insert users
    await client.query(`
      INSERT INTO users (id, email, password, "firstName", "lastName", role, "isActive", "createdAt", "updatedAt")
      VALUES
        ('admin-001', 'admin@example.com', $1, 'Admin', 'User', 'ADMIN', true, NOW(), NOW()),
        ('manager-001', 'manager@example.com', $2, 'Manager', 'User', 'MANAGER', true, NOW(), NOW()),
        ('user-001', 'user@example.com', $3, 'Regular', 'User', 'USER', true, NOW(), NOW())
      ON CONFLICT (email) DO NOTHING;
    `, [adminPassword, managerPassword, userPassword]);

    console.log('✅ Users created');

    // Get user IDs for relationships
    const adminResult = await client.query('SELECT id FROM users WHERE email = $1', ['admin@example.com']);
    const managerResult = await client.query('SELECT id FROM users WHERE email = $1', ['manager@example.com']);
    const userResult = await client.query('SELECT id FROM users WHERE email = $1', ['user@example.com']);

    const adminId = adminResult.rows[0]?.id;
    const managerId = managerResult.rows[0]?.id;
    const userId = userResult.rows[0]?.id;

    // Insert vendors
    await client.query(`
      INSERT INTO vendors (id, name, email, phone, address, "taxId", "businessType", "riskScore", status, "createdAt", "updatedAt")
      VALUES
        ('vendor-001', 'Acme Corporation', 'contact@acme.com', '+1-555-0100', '123 Business St, New York, NY 10001', 'TAX-123456', 'Technology', 25.5, 'IN_PROGRESS', NOW(), NOW()),
        ('vendor-002', 'Global Services Inc', 'info@globalservices.com', '+1-555-0200', '456 Commerce Ave, Los Angeles, CA 90001', 'TAX-789012', 'Consulting', 45.0, 'PENDING', NOW(), NOW()),
        ('vendor-003', 'Tech Solutions Ltd', 'hello@techsolutions.com', '+1-555-0300', '789 Innovation Blvd, San Francisco, CA 94102', 'TAX-345678', 'Software', 15.0, 'APPROVED', NOW(), NOW())
      ON CONFLICT (id) DO NOTHING;
    `);

    console.log('✅ Vendors created');

    // Insert onboardings
    await client.query(`
      INSERT INTO onboardings (id, "vendorId", "createdById", status, progress, "workflowStep", "createdAt", "updatedAt")
      VALUES
        ('onboarding-001', 'vendor-001', $1, 'IN_PROGRESS', 60, 'document_review', NOW(), NOW()),
        ('onboarding-002', 'vendor-002', $2, 'PENDING', 20, 'initial_review', NOW(), NOW()),
        ('onboarding-003', 'vendor-003', $1, 'COMPLETED', 100, 'completed', NOW(), NOW())
      ON CONFLICT (id) DO NOTHING;
    `, [adminId, managerId]);

    console.log('✅ Onboardings created');

    // Insert tasks
    await client.query(`
      INSERT INTO tasks (id, "onboardingId", "assignedToId", title, description, status, "dueDate", "createdAt", "updatedAt")
      VALUES
        ('task-001', 'onboarding-001', $1, 'Review Business License', 'Verify the business license document is valid and up to date', 'IN_PROGRESS', NOW() + INTERVAL '7 days', NOW(), NOW()),
        ('task-002', 'onboarding-001', $2, 'Verify Tax Documents', 'Check tax identification and compliance documents', 'PENDING', NOW() + INTERVAL '5 days', NOW(), NOW()),
        ('task-003', 'onboarding-002', $1, 'Initial Vendor Assessment', 'Complete initial risk assessment and vendor profile review', 'PENDING', NOW() + INTERVAL '3 days', NOW(), NOW())
      ON CONFLICT (id) DO NOTHING;
    `, [userId, managerId]);

    console.log('✅ Tasks created');

    // Insert documents
    await client.query(`
      INSERT INTO documents (id, "onboardingId", "vendorId", type, "fileName", "filePath", "fileSize", "mimeType", verified, "createdAt", "updatedAt")
      VALUES
        ('doc-001', 'onboarding-001', 'vendor-001', 'BUSINESS_LICENSE', 'business_license.pdf', '/uploads/documents/business_license_001.pdf', 245760, 'application/pdf', false, NOW(), NOW()),
        ('doc-002', 'onboarding-001', 'vendor-001', 'TAX_DOCUMENT', 'tax_certificate.pdf', '/uploads/documents/tax_certificate_001.pdf', 189440, 'application/pdf', true, NOW(), NOW()),
        ('doc-003', 'onboarding-003', 'vendor-003', 'CONTRACT', 'service_agreement.pdf', '/uploads/documents/service_agreement_003.pdf', 512000, 'application/pdf', true, NOW(), NOW())
      ON CONFLICT (id) DO NOTHING;
    `);

    console.log('✅ Documents created');

    // Insert approvals
    await client.query(`
      INSERT INTO approvals (id, "onboardingId", "approverId", status, comment, "createdAt", "updatedAt")
      VALUES
        ('approval-001', 'onboarding-001', $1, 'PENDING', 'Awaiting final document verification', NOW(), NOW()),
        ('approval-002', 'onboarding-003', $2, 'APPROVED', 'All requirements met. Vendor approved.', NOW(), NOW())
      ON CONFLICT (id) DO NOTHING;
    `, [managerId, adminId]);

    console.log('✅ Approvals created');

    // Insert notifications
    await client.query(`
      INSERT INTO notifications (id, "userId", type, title, message, link, read, "createdAt")
      VALUES
        ('notif-001', $1, 'TASK_ASSIGNED', 'New Task Assigned', 'You have been assigned to review Business License for Acme Corporation', '/onboardings/onboarding-001', false, NOW()),
        ('notif-002', $2, 'APPROVAL_REQUIRED', 'Approval Required', 'Onboarding for Acme Corporation requires your approval', '/onboardings/onboarding-001', false, NOW()),
        ('notif-003', $3, 'TASK_COMPLETED', 'Task Completed', 'Onboarding for Tech Solutions Ltd has been completed', '/onboardings/onboarding-003', true, NOW())
      ON CONFLICT (id) DO NOTHING;
    `, [userId, managerId, adminId]);

    console.log('✅ Notifications created');

    // Insert audit logs
    await client.query(`
      INSERT INTO audit_logs (id, "userId", action, "entityType", "entityId", "ipAddress", "userAgent", "createdAt")
      VALUES
        ('audit-001', $1, 'CREATE', 'Onboarding', 'onboarding-001', '192.168.1.100', 'Mozilla/5.0', NOW()),
        ('audit-002', $2, 'UPDATE', 'Task', 'task-001', '192.168.1.101', 'Mozilla/5.0', NOW()),
        ('audit-003', $3, 'APPROVE', 'Document', 'doc-002', '192.168.1.102', 'Mozilla/5.0', NOW())
      ON CONFLICT (id) DO NOTHING;
    `, [adminId, userId, managerId]);

    console.log('✅ Audit logs created');
    console.log('🎉 Seeding completed!');
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    throw error;
  } finally {
    await client.end();
  }
}

seed();

