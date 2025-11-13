import { Response } from 'express';
import pool from '../config/database';
import { AuthRequest } from '../middleware/auth';
import QRCode from 'qrcode';

export const getAllEquipment = async (req: AuthRequest, res: Response) => {
  try {
    const { search, status, labId, departmentId } = req.query;

    let query = `
      SELECT e.*, 
        l.name as lab_name, l.lab_code, l.department_id,
        d.name as department_name, d.code as department_code,
        f.name as faculty_name, f.email as faculty_email
      FROM equipment e
      LEFT JOIN labs l ON e.lab_id = l.id
      LEFT JOIN departments d ON l.department_id = d.id
      LEFT JOIN users f ON e.faculty_in_charge_id = f.id
      WHERE 1=1
    `;
    const params: any[] = [];
    let paramCount = 1;

    if (search) {
      query += ` AND (e.name ILIKE $${paramCount} OR e.serial_no ILIKE $${paramCount} OR e.make ILIKE $${paramCount})`;
      params.push(`%${search}%`);
      paramCount++;
    }

    if (status) {
      query += ` AND e.working_status = $${paramCount}`;
      params.push(status);
      paramCount++;
    }

    if (labId) {
      query += ` AND e.lab_id = $${paramCount}`;
      params.push(labId);
      paramCount++;
    }

    if (departmentId) {
      query += ` AND l.department_id = $${paramCount}`;
      params.push(departmentId);
      paramCount++;
    }

    query += ' ORDER BY e.created_at DESC';

    const result = await pool.query(query, params);

    const equipment = result.rows.map(row => ({
      id: row.id,
      qrCode: row.qr_code,
      name: row.name,
      make: row.make,
      serialNo: row.serial_no,
      modelNo: row.model_no,
      purchaseDate: row.purchase_date,
      cost: parseFloat(row.cost),
      fundingSource: row.funding_source,
      stockPageNo: row.stock_page_no,
      stockSerialNo: row.stock_serial_no,
      block: row.block,
      hallNo: row.hall_no,
      physicalPresence: row.physical_presence,
      workingStatus: row.working_status,
      remarks: row.remarks,
      labId: row.lab_id,
      lab: {
        id: row.lab_id,
        name: row.lab_name,
        labCode: row.lab_code,
        departmentId: row.department_id,
      },
      facultyInChargeId: row.faculty_in_charge_id,
      facultyInCharge: {
        id: row.faculty_in_charge_id,
        name: row.faculty_name,
        email: row.faculty_email,
      },
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    }));

    res.json(equipment);
  } catch (error) {
    console.error('Get equipment error:', error);
    res.status(500).json({ error: 'Failed to fetch equipment' });
  }
};

export const getEquipmentById = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `SELECT e.*, 
        l.name as lab_name, l.lab_code, l.block as lab_block, l.hall_no as lab_hall_no, l.department_id,
        d.name as department_name, d.code as department_code,
        f.name as faculty_name, f.email as faculty_email, f.phone as faculty_phone
      FROM equipment e
      LEFT JOIN labs l ON e.lab_id = l.id
      LEFT JOIN departments d ON l.department_id = d.id
      LEFT JOIN users f ON e.faculty_in_charge_id = f.id
      WHERE e.id = $1`,
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Equipment not found' });
    }

    const row = result.rows[0];
    const equipment = {
      id: row.id,
      qrCode: row.qr_code,
      name: row.name,
      make: row.make,
      serialNo: row.serial_no,
      modelNo: row.model_no,
      purchaseDate: row.purchase_date,
      cost: parseFloat(row.cost),
      fundingSource: row.funding_source,
      stockPageNo: row.stock_page_no,
      stockSerialNo: row.stock_serial_no,
      block: row.block,
      hallNo: row.hall_no,
      physicalPresence: row.physical_presence,
      workingStatus: row.working_status,
      remarks: row.remarks,
      labId: row.lab_id,
      lab: {
        id: row.lab_id,
        name: row.lab_name,
        labCode: row.lab_code,
        block: row.lab_block,
        hallNo: row.lab_hall_no,
        departmentId: row.department_id,
      },
      facultyInChargeId: row.faculty_in_charge_id,
      facultyInCharge: {
        id: row.faculty_in_charge_id,
        name: row.faculty_name,
        email: row.faculty_email,
        phone: row.faculty_phone,
      },
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    };

    res.json(equipment);
  } catch (error) {
    console.error('Get equipment by ID error:', error);
    res.status(500).json({ error: 'Failed to fetch equipment' });
  }
};

export const getEquipmentByQRCode = async (req: AuthRequest, res: Response) => {
  try {
    const { qrCode } = req.params;

    const result = await pool.query(
      `SELECT e.*, 
        l.name as lab_name, l.lab_code, l.department_id,
        d.name as department_name,
        f.name as faculty_name
      FROM equipment e
      LEFT JOIN labs l ON e.lab_id = l.id
      LEFT JOIN departments d ON l.department_id = d.id
      LEFT JOIN users f ON e.faculty_in_charge_id = f.id
      WHERE e.qr_code = $1`,
      [qrCode]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Equipment not found' });
    }

    const row = result.rows[0];
    const equipment = {
      id: row.id,
      qrCode: row.qr_code,
      name: row.name,
      make: row.make,
      serialNo: row.serial_no,
      modelNo: row.model_no,
      purchaseDate: row.purchase_date,
      cost: parseFloat(row.cost),
      fundingSource: row.funding_source,
      stockPageNo: row.stock_page_no,
      stockSerialNo: row.stock_serial_no,
      block: row.block,
      hallNo: row.hall_no,
      physicalPresence: row.physical_presence,
      workingStatus: row.working_status,
      remarks: row.remarks,
      labId: row.lab_id,
      lab: {
        id: row.lab_id,
        name: row.lab_name,
        labCode: row.lab_code,
        departmentId: row.department_id,
      },
      facultyInChargeId: row.faculty_in_charge_id,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    };

    res.json(equipment);
  } catch (error) {
    console.error('Get equipment by QR code error:', error);
    res.status(500).json({ error: 'Failed to fetch equipment' });
  }
};

export const createEquipment = async (req: AuthRequest, res: Response) => {
  try {
    const {
      name, make, serialNo, modelNo, purchaseDate, cost, fundingSource,
      stockPageNo, stockSerialNo, block, hallNo, physicalPresence,
      workingStatus, remarks, labId, facultyInChargeId
    } = req.body;

    // Generate unique ID and QR code
    const id = `eq-${Date.now()}`;
    const qrCode = `QR-${Date.now()}`;

    const result = await pool.query(
      `INSERT INTO equipment (
        id, qr_code, name, make, serial_no, model_no, purchase_date, cost,
        funding_source, stock_page_no, stock_serial_no, block, hall_no,
        physical_presence, working_status, remarks, lab_id, faculty_in_charge_id
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18)
      RETURNING *`,
      [id, qrCode, name, make, serialNo, modelNo, purchaseDate, cost,
       fundingSource, stockPageNo, stockSerialNo, block, hallNo,
       physicalPresence, workingStatus, remarks, labId, facultyInChargeId]
    );

    const row = result.rows[0];
    const equipment = {
      id: row.id,
      qrCode: row.qr_code,
      name: row.name,
      make: row.make,
      serialNo: row.serial_no,
      modelNo: row.model_no,
      purchaseDate: row.purchase_date,
      cost: parseFloat(row.cost),
      fundingSource: row.funding_source,
      stockPageNo: row.stock_page_no,
      stockSerialNo: row.stock_serial_no,
      block: row.block,
      hallNo: row.hall_no,
      physicalPresence: row.physical_presence,
      workingStatus: row.working_status,
      remarks: row.remarks,
      labId: row.lab_id,
      facultyInChargeId: row.faculty_in_charge_id,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    };

    res.status(201).json(equipment);
  } catch (error) {
    console.error('Create equipment error:', error);
    res.status(500).json({ error: 'Failed to create equipment' });
  }
};

export const updateEquipment = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const fields: string[] = [];
    const values: any[] = [];
    let paramCount = 1;

    const fieldMap: Record<string, string> = {
      name: 'name',
      make: 'make',
      serialNo: 'serial_no',
      modelNo: 'model_no',
      purchaseDate: 'purchase_date',
      cost: 'cost',
      fundingSource: 'funding_source',
      stockPageNo: 'stock_page_no',
      stockSerialNo: 'stock_serial_no',
      block: 'block',
      hallNo: 'hall_no',
      physicalPresence: 'physical_presence',
      workingStatus: 'working_status',
      remarks: 'remarks',
      labId: 'lab_id',
      facultyInChargeId: 'faculty_in_charge_id',
    };

    Object.keys(updates).forEach(key => {
      if (fieldMap[key]) {
        fields.push(`${fieldMap[key]} = $${paramCount}`);
        values.push(updates[key]);
        paramCount++;
      }
    });

    if (fields.length === 0) {
      return res.status(400).json({ error: 'No valid fields to update' });
    }

    fields.push(`updated_at = CURRENT_TIMESTAMP`);
    values.push(id);

    const query = `
      UPDATE equipment 
      SET ${fields.join(', ')}
      WHERE id = $${paramCount}
      RETURNING *
    `;

    const result = await pool.query(query, values);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Equipment not found' });
    }

    const row = result.rows[0];
    const equipment = {
      id: row.id,
      qrCode: row.qr_code,
      name: row.name,
      make: row.make,
      serialNo: row.serial_no,
      modelNo: row.model_no,
      purchaseDate: row.purchase_date,
      cost: parseFloat(row.cost),
      fundingSource: row.funding_source,
      stockPageNo: row.stock_page_no,
      stockSerialNo: row.stock_serial_no,
      block: row.block,
      hallNo: row.hall_no,
      physicalPresence: row.physical_presence,
      workingStatus: row.working_status,
      remarks: row.remarks,
      labId: row.lab_id,
      facultyInChargeId: row.faculty_in_charge_id,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    };

    res.json(equipment);
  } catch (error) {
    console.error('Update equipment error:', error);
    res.status(500).json({ error: 'Failed to update equipment' });
  }
};

export const deleteEquipment = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    const result = await pool.query('DELETE FROM equipment WHERE id = $1 RETURNING id', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Equipment not found' });
    }

    res.json({ message: 'Equipment deleted successfully' });
  } catch (error) {
    console.error('Delete equipment error:', error);
    res.status(500).json({ error: 'Failed to delete equipment' });
  }
};
