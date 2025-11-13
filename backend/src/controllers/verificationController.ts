import { Response } from 'express';
import pool from '../config/database';
import { AuthRequest } from '../middleware/auth';

export const getAllVerifications = async (req: AuthRequest, res: Response) => {
  try {
    const { startDate, endDate, status, equipmentId, labId } = req.query;

    let query = `
      SELECT v.*, 
        e.name as equipment_name, e.qr_code, e.serial_no, e.lab_id,
        u.name as verified_by_name, u.email as verified_by_email,
        l.name as lab_name
      FROM verifications v
      LEFT JOIN equipment e ON v.equipment_id = e.id
      LEFT JOIN users u ON v.verified_by_id = u.id
      LEFT JOIN labs l ON e.lab_id = l.id
      WHERE 1=1
    `;
    const params: any[] = [];
    let paramCount = 1;

    if (startDate) {
      query += ` AND v.verified_at >= $${paramCount}`;
      params.push(startDate);
      paramCount++;
    }

    if (endDate) {
      query += ` AND v.verified_at <= $${paramCount}`;
      params.push(endDate);
      paramCount++;
    }

    if (status) {
      query += ` AND v.status = $${paramCount}`;
      params.push(status);
      paramCount++;
    }

    if (equipmentId) {
      query += ` AND v.equipment_id = $${paramCount}`;
      params.push(equipmentId);
      paramCount++;
    }

    if (labId) {
      query += ` AND e.lab_id = $${paramCount}`;
      params.push(labId);
      paramCount++;
    }

    query += ' ORDER BY v.verified_at DESC';

    const result = await pool.query(query, params);

    const verifications = result.rows.map(row => ({
      id: row.id,
      equipmentId: row.equipment_id,
      equipment: {
        id: row.equipment_id,
        name: row.equipment_name,
        qrCode: row.qr_code,
        serialNo: row.serial_no,
        labId: row.lab_id,
      },
      verifiedById: row.verified_by_id,
      verifiedBy: {
        id: row.verified_by_id,
        name: row.verified_by_name,
        email: row.verified_by_email,
      },
      status: row.status,
      physicalPresence: row.physical_presence,
      workingStatus: row.working_status,
      remarks: row.remarks,
      latitude: row.latitude ? parseFloat(row.latitude) : undefined,
      longitude: row.longitude ? parseFloat(row.longitude) : undefined,
      verifiedAt: row.verified_at,
    }));

    res.json(verifications);
  } catch (error) {
    console.error('Get verifications error:', error);
    res.status(500).json({ error: 'Failed to fetch verifications' });
  }
};

export const createVerification = async (req: AuthRequest, res: Response) => {
  try {
    const {
      equipmentId,
      status,
      physicalPresence,
      workingStatus,
      remarks,
      latitude,
      longitude,
    } = req.body;

    if (!req.user) {
      return res.status(401).json({ error: 'Not authenticated' });
    }

    const id = `ver-${Date.now()}`;

    const result = await pool.query(
      `INSERT INTO verifications (
        id, equipment_id, verified_by_id, status, physical_presence,
        working_status, remarks, latitude, longitude
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
      RETURNING *`,
      [id, equipmentId, req.user.id, status, physicalPresence, workingStatus, remarks, latitude, longitude]
    );

    // Update equipment status
    await pool.query(
      `UPDATE equipment 
       SET physical_presence = $1, working_status = $2, updated_at = CURRENT_TIMESTAMP
       WHERE id = $3`,
      [physicalPresence, workingStatus, equipmentId]
    );

    const row = result.rows[0];
    const verification = {
      id: row.id,
      equipmentId: row.equipment_id,
      verifiedById: row.verified_by_id,
      status: row.status,
      physicalPresence: row.physical_presence,
      workingStatus: row.working_status,
      remarks: row.remarks,
      latitude: row.latitude ? parseFloat(row.latitude) : undefined,
      longitude: row.longitude ? parseFloat(row.longitude) : undefined,
      verifiedAt: row.verified_at,
    };

    res.status(201).json(verification);
  } catch (error) {
    console.error('Create verification error:', error);
    res.status(500).json({ error: 'Failed to create verification' });
  }
};

export const getMonthlyStatus = async (req: AuthRequest, res: Response) => {
  try {
    const { month, year } = req.query;

    if (!month || !year) {
      return res.status(400).json({ error: 'Month and year are required' });
    }

    const startDate = new Date(parseInt(year as string), parseInt(month as string), 1);
    const endDate = new Date(parseInt(year as string), parseInt(month as string) + 1, 0);

    const result = await pool.query(
      `SELECT 
        EXTRACT(DAY FROM verified_at) as day,
        COUNT(*) as count
       FROM verifications
       WHERE verified_at >= $1 AND verified_at <= $2
       GROUP BY EXTRACT(DAY FROM verified_at)
       ORDER BY day`,
      [startDate, endDate]
    );

    const dailyCounts: Record<number, number> = {};
    result.rows.forEach(row => {
      dailyCounts[parseInt(row.day)] = parseInt(row.count);
    });

    res.json(dailyCounts);
  } catch (error) {
    console.error('Get monthly status error:', error);
    res.status(500).json({ error: 'Failed to fetch monthly status' });
  }
};
