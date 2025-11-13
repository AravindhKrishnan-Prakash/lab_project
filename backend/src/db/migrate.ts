import pool from '../config/database';

const createTables = async () => {
  const client = await pool.connect();
  
  try {
    await client.query('BEGIN');

    // Create departments table
    await client.query(`
      CREATE TABLE IF NOT EXISTS departments (
        id VARCHAR(50) PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        code VARCHAR(50) NOT NULL UNIQUE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Create users table
    await client.query(`
      CREATE TABLE IF NOT EXISTS users (
        id VARCHAR(50) PRIMARY KEY,
        email VARCHAR(255) NOT NULL UNIQUE,
        password VARCHAR(255) NOT NULL,
        name VARCHAR(255) NOT NULL,
        role VARCHAR(50) NOT NULL,
        phone VARCHAR(20),
        department_id VARCHAR(50) REFERENCES departments(id),
        avatar TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Create labs table
    await client.query(`
      CREATE TABLE IF NOT EXISTS labs (
        id VARCHAR(50) PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        lab_code VARCHAR(50) NOT NULL UNIQUE,
        block VARCHAR(50) NOT NULL,
        hall_no VARCHAR(50) NOT NULL,
        floor VARCHAR(50),
        capacity INTEGER,
        department_id VARCHAR(50) NOT NULL REFERENCES departments(id),
        in_charge_id VARCHAR(50) NOT NULL REFERENCES users(id),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Create equipment table
    await client.query(`
      CREATE TABLE IF NOT EXISTS equipment (
        id VARCHAR(50) PRIMARY KEY,
        qr_code VARCHAR(100) NOT NULL UNIQUE,
        name VARCHAR(255) NOT NULL,
        make VARCHAR(255) NOT NULL,
        serial_no VARCHAR(100) NOT NULL,
        model_no VARCHAR(100),
        purchase_date DATE NOT NULL,
        cost DECIMAL(12, 2) NOT NULL,
        funding_source VARCHAR(255) NOT NULL,
        stock_page_no VARCHAR(50) NOT NULL,
        stock_serial_no VARCHAR(50) NOT NULL,
        block VARCHAR(50) NOT NULL,
        hall_no VARCHAR(50) NOT NULL,
        physical_presence BOOLEAN DEFAULT true,
        working_status VARCHAR(50) NOT NULL,
        remarks TEXT,
        lab_id VARCHAR(50) NOT NULL REFERENCES labs(id),
        faculty_in_charge_id VARCHAR(50) NOT NULL REFERENCES users(id),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Create verifications table
    await client.query(`
      CREATE TABLE IF NOT EXISTS verifications (
        id VARCHAR(50) PRIMARY KEY,
        equipment_id VARCHAR(50) NOT NULL REFERENCES equipment(id) ON DELETE CASCADE,
        verified_by_id VARCHAR(50) NOT NULL REFERENCES users(id),
        status VARCHAR(50) NOT NULL,
        physical_presence BOOLEAN NOT NULL,
        working_status VARCHAR(50) NOT NULL,
        remarks TEXT,
        latitude DECIMAL(10, 8),
        longitude DECIMAL(11, 8),
        verified_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Create indexes
    await client.query(`
      CREATE INDEX IF NOT EXISTS idx_equipment_lab ON equipment(lab_id);
      CREATE INDEX IF NOT EXISTS idx_equipment_qr ON equipment(qr_code);
      CREATE INDEX IF NOT EXISTS idx_verifications_equipment ON verifications(equipment_id);
      CREATE INDEX IF NOT EXISTS idx_verifications_date ON verifications(verified_at);
      CREATE INDEX IF NOT EXISTS idx_labs_department ON labs(department_id);
      CREATE INDEX IF NOT EXISTS idx_users_department ON users(department_id);
    `);

    await client.query('COMMIT');
    console.log('✅ Database tables created successfully');
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('❌ Error creating tables:', error);
    throw error;
  } finally {
    client.release();
  }
};

// Run migration
createTables()
  .then(() => {
    console.log('Migration completed');
    process.exit(0);
  })
  .catch((error) => {
    console.error('Migration failed:', error);
    process.exit(1);
  });
