import pool from '../config/database';
import bcrypt from 'bcryptjs';

const seedData = async () => {
  const client = await pool.connect();
  
  try {
    await client.query('BEGIN');

    // Seed departments
    const departments = [
      { id: 'dept-1', name: 'Computer Science and Engineering', code: 'CSE' },
      { id: 'dept-2', name: 'Electronics and Communication Engineering', code: 'ECE' },
      { id: 'dept-3', name: 'Mechanical Engineering', code: 'MECH' },
      { id: 'dept-4', name: 'Electrical and Electronics Engineering', code: 'EEE' },
    ];

    for (const dept of departments) {
      await client.query(
        'INSERT INTO departments (id, name, code) VALUES ($1, $2, $3) ON CONFLICT (id) DO NOTHING',
        [dept.id, dept.name, dept.code]
      );
    }

    // Seed users with hashed passwords
    const hashedPassword = await bcrypt.hash('password123', 10);
    const users = [
      { id: 'user-1', email: 'principal@psg.edu', name: 'Dr. Principal', role: 'PRINCIPAL', department_id: null },
      { id: 'user-2', email: 'hod.cse@psg.edu', name: 'Dr. CSE HOD', role: 'HOD', department_id: 'dept-1' },
      { id: 'user-3', email: 'faculty.cse@psg.edu', name: 'Prof. Kumar', role: 'FACULTY', department_id: 'dept-1', phone: '9876543210' },
      { id: 'user-4', email: 'lab.cse@psg.edu', name: 'Lab Assistant', role: 'LAB_ASSISTANT', department_id: 'dept-1', phone: '9876543211' },
      { id: 'user-5', email: 'hod.ece@psg.edu', name: 'Dr. ECE HOD', role: 'HOD', department_id: 'dept-2' },
    ];

    for (const user of users) {
      await client.query(
        `INSERT INTO users (id, email, password, name, role, department_id, phone) 
         VALUES ($1, $2, $3, $4, $5, $6, $7) ON CONFLICT (id) DO NOTHING`,
        [user.id, user.email, hashedPassword, user.name, user.role, user.department_id, user.phone || null]
      );
    }

    // Seed labs
    const labs = [
      { id: 'lab-1', name: 'Computer Networks Lab', lab_code: 'CSE-LAB-01', block: 'A', hall_no: '101', floor: '1', capacity: 60, department_id: 'dept-1', in_charge_id: 'user-3' },
      { id: 'lab-2', name: 'Programming Lab', lab_code: 'CSE-LAB-02', block: 'A', hall_no: '102', floor: '1', capacity: 60, department_id: 'dept-1', in_charge_id: 'user-3' },
      { id: 'lab-3', name: 'Digital Electronics Lab', lab_code: 'ECE-LAB-01', block: 'B', hall_no: '201', floor: '2', capacity: 40, department_id: 'dept-2', in_charge_id: 'user-5' },
    ];

    for (const lab of labs) {
      await client.query(
        `INSERT INTO labs (id, name, lab_code, block, hall_no, floor, capacity, department_id, in_charge_id) 
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) ON CONFLICT (id) DO NOTHING`,
        [lab.id, lab.name, lab.lab_code, lab.block, lab.hall_no, lab.floor, lab.capacity, lab.department_id, lab.in_charge_id]
      );
    }

    // Seed equipment
    const equipment = [
      {
        id: 'eq-1',
        qr_code: 'QR-CSE-001',
        name: 'Dell OptiPlex 7090',
        make: 'Dell',
        serial_no: 'SN-DELL-001',
        model_no: 'OptiPlex 7090',
        purchase_date: '2023-01-15',
        cost: 45000,
        funding_source: 'College Fund',
        stock_page_no: 'P-001',
        stock_serial_no: 'SS-001',
        block: 'A',
        hall_no: '101',
        physical_presence: true,
        working_status: 'WORKING',
        lab_id: 'lab-1',
        faculty_in_charge_id: 'user-3'
      },
      {
        id: 'eq-2',
        qr_code: 'QR-CSE-002',
        name: 'HP ProDesk 600',
        make: 'HP',
        serial_no: 'SN-HP-001',
        model_no: 'ProDesk 600 G6',
        purchase_date: '2023-02-20',
        cost: 42000,
        funding_source: 'Government Grant',
        stock_page_no: 'P-001',
        stock_serial_no: 'SS-002',
        block: 'A',
        hall_no: '101',
        physical_presence: true,
        working_status: 'WORKING',
        lab_id: 'lab-1',
        faculty_in_charge_id: 'user-3'
      },
      {
        id: 'eq-3',
        qr_code: 'QR-CSE-003',
        name: 'Cisco Router 2911',
        make: 'Cisco',
        serial_no: 'SN-CISCO-001',
        model_no: '2911',
        purchase_date: '2022-08-10',
        cost: 85000,
        funding_source: 'Industry Collaboration',
        stock_page_no: 'P-002',
        stock_serial_no: 'SS-003',
        block: 'A',
        hall_no: '101',
        physical_presence: true,
        working_status: 'REPAIRABLE',
        remarks: 'Port 2 not working',
        lab_id: 'lab-1',
        faculty_in_charge_id: 'user-3'
      }
    ];

    for (const eq of equipment) {
      await client.query(
        `INSERT INTO equipment (id, qr_code, name, make, serial_no, model_no, purchase_date, cost, 
         funding_source, stock_page_no, stock_serial_no, block, hall_no, physical_presence, 
         working_status, remarks, lab_id, faculty_in_charge_id) 
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18) 
         ON CONFLICT (id) DO NOTHING`,
        [eq.id, eq.qr_code, eq.name, eq.make, eq.serial_no, eq.model_no, eq.purchase_date, eq.cost,
         eq.funding_source, eq.stock_page_no, eq.stock_serial_no, eq.block, eq.hall_no, 
         eq.physical_presence, eq.working_status, eq.remarks || null, eq.lab_id, eq.faculty_in_charge_id]
      );
    }

    // Seed verifications
    const verifications = [
      {
        id: 'ver-1',
        equipment_id: 'eq-1',
        verified_by_id: 'user-4',
        status: 'VERIFIED',
        physical_presence: true,
        working_status: 'WORKING',
        verified_at: new Date('2024-11-01')
      },
      {
        id: 'ver-2',
        equipment_id: 'eq-2',
        verified_by_id: 'user-4',
        status: 'VERIFIED',
        physical_presence: true,
        working_status: 'WORKING',
        verified_at: new Date('2024-11-02')
      }
    ];

    for (const ver of verifications) {
      await client.query(
        `INSERT INTO verifications (id, equipment_id, verified_by_id, status, physical_presence, 
         working_status, verified_at) 
         VALUES ($1, $2, $3, $4, $5, $6, $7) ON CONFLICT (id) DO NOTHING`,
        [ver.id, ver.equipment_id, ver.verified_by_id, ver.status, ver.physical_presence, 
         ver.working_status, ver.verified_at]
      );
    }

    await client.query('COMMIT');
    console.log('✅ Database seeded successfully');
    console.log('\n📧 Test credentials:');
    console.log('Email: principal@psg.edu | Password: password123');
    console.log('Email: hod.cse@psg.edu | Password: password123');
    console.log('Email: faculty.cse@psg.edu | Password: password123');
    console.log('Email: lab.cse@psg.edu | Password: password123');
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('❌ Error seeding database:', error);
    throw error;
  } finally {
    client.release();
  }
};

seedData()
  .then(() => {
    console.log('Seeding completed');
    process.exit(0);
  })
  .catch((error) => {
    console.error('Seeding failed:', error);
    process.exit(1);
  });
