const { Pool } = require('pg');

const pool = new Pool({
  host: '127.0.0.1',
  port: 5433,
  database: 'onboarding_db',
  user: 'onboarding_user',
  password: 'onboarding_pass',
});

async function createSampleData() {
  try {
    await pool.connect();
    console.log('🌱 Creating sample data...\n');
    
    // Get a user ID
    const userResult = await pool.query('SELECT id FROM users LIMIT 1');
    if (userResult.rows.length === 0) {
      console.log('❌ No users found. Please create a user first.');
      process.exit(1);
    }
    const userId = userResult.rows[0].id;
    console.log('✅ Using user ID:', userId);
    
    // Create a vendor
    const vendorResult = await pool.query(
      `INSERT INTO vendors (id, name, email, phone, "businessType", "riskScore", status, "createdAt", "updatedAt") 
       VALUES ($1, $2, $3, $4, $5, $6, $7, NOW(), NOW()) 
       ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name
       RETURNING id`,
      ['vendor-test-001', 'Test Vendor Inc', 'testvendor@example.com', '+1-555-0100', 'Technology', 25.0, 'PENDING']
    );
    const vendorId = vendorResult.rows[0].id;
    console.log('✅ Created vendor:', vendorId);
    
    // Create an onboarding
    const onboardingResult = await pool.query(
      `INSERT INTO onboardings (id, "vendorId", "createdById", status, progress, "workflowStep", "createdAt", "updatedAt") 
       VALUES ($1, $2, $3, $4, $5, $6, NOW(), NOW()) 
       ON CONFLICT (id) DO UPDATE SET status = EXCLUDED.status
       RETURNING id`,
      ['onboarding-test-001', vendorId, userId, 'IN_PROGRESS', 30, 'document_upload']
    );
    const onboardingId = onboardingResult.rows[0].id;
    console.log('✅ Created onboarding:', onboardingId);
    
    console.log('\n🎉 Sample data created successfully!');
    console.log('\n📋 Use these IDs to upload documents:');
    console.log('   Onboarding ID:', onboardingId);
    console.log('   Vendor ID:', vendorId);
    console.log('\n💡 You can now go to the Upload Documents page and use the Onboarding ID above!');
    
  } catch (error) {
    console.error('❌ Error:', error.message);
    if (error.code === '23505') {
      console.log('ℹ️  Sample data already exists. Using existing data...');
      // Try to get existing data
      const existing = await pool.query('SELECT id FROM onboardings LIMIT 1');
      if (existing.rows.length > 0) {
        console.log('✅ Found existing onboarding:', existing.rows[0].id);
      }
    }
  } finally {
    await pool.end();
  }
}

createSampleData();

