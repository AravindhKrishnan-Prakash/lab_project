import pool from '../config/database';

const clearKeepDepartments = async () => {
  const client = await pool.connect();
  
  try {
    await client.query('BEGIN');

    console.log('🗑️  Clearing database (keeping departments)...\n');

    // Delete in correct order (respecting foreign keys)
    
    // 1. Delete verifications (depends on equipment and users)
    const verificationsResult = await client.query('DELETE FROM verifications RETURNING id');
    console.log(`✅ Deleted ${verificationsResult.rowCount} verifications`);

    // 2. Delete equipment (depends on labs and users)
    const equipmentResult = await client.query('DELETE FROM equipment RETURNING id');
    console.log(`✅ Deleted ${equipmentResult.rowCount} equipment items`);

    // 3. Delete labs (depends on departments and users)
    const labsResult = await client.query('DELETE FROM labs RETURNING id');
    console.log(`✅ Deleted ${labsResult.rowCount} labs`);

    // 4. Delete users (depends on departments)
    const usersResult = await client.query('DELETE FROM users RETURNING id');
    console.log(`✅ Deleted ${usersResult.rowCount} users`);

    // Keep departments!
    const departmentsResult = await client.query('SELECT COUNT(*) as count FROM departments');
    console.log(`✅ Kept ${departmentsResult.rows[0].count} departments`);

    await client.query('COMMIT');
    
    console.log('\n✅ Database cleared successfully!');
    console.log('\n📊 Current state:');
    console.log(`   Departments: ${departmentsResult.rows[0].count} (kept)`);
    console.log('   Users: 0');
    console.log('   Labs: 0');
    console.log('   Equipment: 0');
    console.log('   Verifications: 0');
    console.log('\n💡 Database is ready for fresh data.');
    console.log('   Departments are preserved for registration.');
    console.log('   You can now register new users and add data through the application.');
    
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('❌ Error clearing database:', error);
    throw error;
  } finally {
    client.release();
  }
};

// Run clear
clearKeepDepartments()
  .then(() => {
    console.log('\n✅ Clear completed');
    process.exit(0);
  })
  .catch((error) => {
    console.error('\n❌ Clear failed:', error);
    process.exit(1);
  });
