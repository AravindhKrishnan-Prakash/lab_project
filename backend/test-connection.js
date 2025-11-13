// Quick test script to verify database connection
const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432'),
  database: process.env.DB_NAME || 'psg_lab_track',
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
});

async function testConnection() {
  try {
    console.log('🔍 Testing database connection...\n');
    console.log('Configuration:');
    console.log(`  Host: ${process.env.DB_HOST || 'localhost'}`);
    console.log(`  Port: ${process.env.DB_PORT || '5432'}`);
    console.log(`  Database: ${process.env.DB_NAME || 'psg_lab_track'}`);
    console.log(`  User: ${process.env.DB_USER || 'postgres'}\n`);

    // Test connection
    const client = await pool.connect();
    console.log('✅ Database connection successful!\n');

    // Check if tables exist
    const result = await client.query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public'
      ORDER BY table_name;
    `);

    if (result.rows.length === 0) {
      console.log('⚠️  No tables found. Run migrations:');
      console.log('   npm run migrate\n');
    } else {
      console.log('📊 Tables found:');
      result.rows.forEach(row => {
        console.log(`   ✅ ${row.table_name}`);
      });
      console.log('');

      // Count records
      const counts = await client.query(`
        SELECT 
          (SELECT COUNT(*) FROM departments) as departments,
          (SELECT COUNT(*) FROM users) as users,
          (SELECT COUNT(*) FROM labs) as labs,
          (SELECT COUNT(*) FROM equipment) as equipment,
          (SELECT COUNT(*) FROM verifications) as verifications;
      `);

      console.log('📈 Record counts:');
      const data = counts.rows[0];
      console.log(`   Departments: ${data.departments}`);
      console.log(`   Users: ${data.users}`);
      console.log(`   Labs: ${data.labs}`);
      console.log(`   Equipment: ${data.equipment}`);
      console.log(`   Verifications: ${data.verifications}\n`);

      if (parseInt(data.users) === 0) {
        console.log('⚠️  No data found. Run seed:');
        console.log('   npm run seed\n');
      } else {
        console.log('✅ Database is ready!\n');
        console.log('🚀 Start the server with:');
        console.log('   npm run dev\n');
      }
    }

    client.release();
    await pool.end();
  } catch (error) {
    console.error('❌ Database connection failed!\n');
    console.error('Error:', error.message);
    console.error('\n💡 Troubleshooting:');
    console.error('1. Check if PostgreSQL is running');
    console.error('2. Verify credentials in .env file');
    console.error('3. Ensure database "psg_lab_track" exists\n');
    process.exit(1);
  }
}

testConnection();
