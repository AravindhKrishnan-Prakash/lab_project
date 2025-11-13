import { Response } from 'express';
import pool from '../config/database';
import { AuthRequest } from '../middleware/auth';

export const getAllLabs = async (req: AuthRequest, res: Response) => {
  try {
    const { departmentId } = req.query;

    let query = `
      SELECT l.*, 
        d.name as department_name, d.code as department_code,
        u.name as in_charge_name, u.email as in_charge_email
      FROM labs l
      LEFT JOIN departments d ON l.department_id = d.id
      LEFT JOIN users u ON l.in_charge_id = u.id
      WHERE 1=1
    `;
    const params: any[] = [];

    if (departmentId) {
      query += ' AND l.department_id = $1';
      params.push(departmentId);
    }

    query += ' ORDER BY l.name';

    const result = await pool.query(query, params);

    const labs = result.rows.map(row => ({
      id: row.id,
      name: row.name,
      labCode: row.lab_code,
      block: row.block,
      hallNo: row.hall_no,
      floor: row.floor,
      capacity: row.capacity,
      departmentId: row.department_id,
      department: {
        id: row.department_id,
        name: row.department_name,
        code: row.department_code,
      },
      inChargeId: row.in_charge_id,
      inCharge: {
        id: row.in_charge_id,
        name: row.in_charge_name,
        email: row.in_charge_email,
      },
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    }));

    res.json(labs);
  } catch (error) {
    console.error('Get labs error:', error);
    res.status(500).json({ error: 'Failed to fetch labs' });
  }
};

export const getLabById = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `SELECT l.*, 
        d.name as department_name, d.code as department_code,
        u.name as in_charge_name, u.email as in_charge_email, u.phone as in_charge_phone
      FROM labs l
      LEFT JOIN departments d ON l.department_id = d.id
      LEFT JOIN users u ON l.in_charge_id = u.id
      WHERE l.id = $1`,
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Lab not found' });
    }

    const row = result.rows[0];
    const lab = {
      id: row.id,
      name: row.name,
      labCode: row.lab_code,
      block: row.block,
      hallNo: row.hall_no,
      floor: row.floor,
      capacity: row.capacity,
      departmentId: row.department_id,
      department: {
        id: row.department_id,
        name: row.department_name,
        code: row.department_code,
      },
      inChargeId: row.in_charge_id,
      inCharge: {
        id: row.in_charge_id,
        name: row.in_charge_name,
        email: row.in_charge_email,
        phone: row.in_charge_phone,
      },
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    };

    res.json(lab);
  } catch (error) {
    console.error('Get lab by ID error:', error);
    res.status(500).json({ error: 'Failed to fetch lab' });
  }
};

export const createLab = async (req: AuthRequest, res: Response) => {
  try {
    const { name, labCode, block, hallNo, floor, capacity, departmentId, inChargeId } = req.body;

    const id = `lab-${Date.now()}`;

    const result = await pool.query(
      `INSERT INTO labs (id, name, lab_code, block, hall_no, floor, capacity, department_id, in_charge_id)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       RETURNING *`,
      [id, name, labCode, block, hallNo, floor, capacity, departmentId, inChargeId]
    );

    const row = result.rows[0];
    const lab = {
      id: row.id,
      name: row.name,
      labCode: row.lab_code,
      block: row.block,
      hallNo: row.hall_no,
      floor: row.floor,
      capacity: row.capacity,
      departmentId: row.department_id,
      inChargeId: row.in_charge_id,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    };

    res.status(201).json(lab);
  } catch (error) {
    console.error('Create lab error:', error);
    res.status(500).json({ error: 'Failed to create lab' });
  }
};

export const updateLab = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const fields: string[] = [];
    const values: any[] = [];
    let paramCount = 1;

    const fieldMap: Record<string, string> = {
      name: 'name',
      labCode: 'lab_code',
      block: 'block',
      hallNo: 'hall_no',
      floor: 'floor',
      capacity: 'capacity',
      departmentId: 'department_id',
      inChargeId: 'in_charge_id',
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
      UPDATE labs 
      SET ${fields.join(', ')}
      WHERE id = $${paramCount}
      RETURNING *
    `;

    const result = await pool.query(query, values);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Lab not found' });
    }

    const row = result.rows[0];
    const lab = {
      id: row.id,
      name: row.name,
      labCode: row.lab_code,
      block: row.block,
      hallNo: row.hall_no,
      floor: row.floor,
      capacity: row.capacity,
      departmentId: row.department_id,
      inChargeId: row.in_charge_id,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    };

    res.json(lab);
  } catch (error) {
    console.error('Update lab error:', error);
    res.status(500).json({ error: 'Failed to update lab' });
  }
};
