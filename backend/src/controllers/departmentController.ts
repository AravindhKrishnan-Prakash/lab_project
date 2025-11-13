import { Response } from 'express';
import pool from '../config/database';
import { AuthRequest } from '../middleware/auth';

export const getAllDepartments = async (req: AuthRequest, res: Response) => {
  try {
    const result = await pool.query('SELECT * FROM departments ORDER BY name');

    const departments = result.rows.map(row => ({
      id: row.id,
      name: row.name,
      code: row.code,
      createdAt: row.created_at,
    }));

    res.json(departments);
  } catch (error) {
    console.error('Get departments error:', error);
    res.status(500).json({ error: 'Failed to fetch departments' });
  }
};
