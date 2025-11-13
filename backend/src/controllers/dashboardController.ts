import { Response } from 'express';
import pool from '../config/database';
import { AuthRequest } from '../middleware/auth';

export const getOverview = async (req: AuthRequest, res: Response) => {
  try {
    const now = new Date();
    const firstDayOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

    // Total equipment count
    const totalResult = await pool.query('SELECT COUNT(*) as count FROM equipment');
    const totalEquipment = parseInt(totalResult.rows[0].count);

    // Verified this month
    const verifiedResult = await pool.query(
      'SELECT COUNT(DISTINCT equipment_id) as count FROM verifications WHERE verified_at >= $1',
      [firstDayOfMonth]
    );
    const verifiedThisMonth = parseInt(verifiedResult.rows[0].count);

    // Pending this month
    const pendingThisMonth = totalEquipment - verifiedThisMonth;

    // Equipment needing attention
    const needsAttentionResult = await pool.query(
      `SELECT COUNT(*) as count FROM equipment 
       WHERE working_status != 'WORKING' OR physical_presence = false`
    );
    const needsAttentionCount = parseInt(needsAttentionResult.rows[0].count);

    // Verification rate
    const verificationRate = totalEquipment > 0 
      ? `${Math.round((verifiedThisMonth / totalEquipment) * 100)}%`
      : '0%';

    // Monthly verification trend (last 6 months)
    const monthlyTrendResult = await pool.query(`
      SELECT 
        TO_CHAR(verified_at, 'Mon') as month,
        COUNT(*) as count
      FROM verifications
      WHERE verified_at >= NOW() - INTERVAL '6 months'
      GROUP BY TO_CHAR(verified_at, 'Mon'), EXTRACT(MONTH FROM verified_at)
      ORDER BY EXTRACT(MONTH FROM verified_at)
    `);

    const monthlyVerifications = monthlyTrendResult.rows.map(row => ({
      month: row.month,
      count: parseInt(row.count),
    }));

    // Equipment status distribution
    const statusResult = await pool.query(`
      SELECT 
        working_status as status,
        COUNT(*) as count
      FROM equipment
      GROUP BY working_status
    `);

    const statusColors: Record<string, string> = {
      WORKING: '#10b981',
      NOT_WORKING: '#ef4444',
      REPAIRABLE: '#f59e0b',
      TO_BE_SCRAPPED: '#6b7280',
    };

    const equipmentStatus = statusResult.rows.map(row => ({
      status: row.status,
      count: parseInt(row.count),
      fill: statusColors[row.status] || '#6b7280',
    }));

    res.json({
      totalEquipment,
      verifiedThisMonth,
      pendingThisMonth,
      needsAttentionCount,
      verificationRate,
      monthlyVerifications,
      equipmentStatus,
    });
  } catch (error) {
    console.error('Get overview error:', error);
    res.status(500).json({ error: 'Failed to fetch dashboard overview' });
  }
};

export const getRecentActivity = async (req: AuthRequest, res: Response) => {
  try {
    const result = await pool.query(`
      SELECT 
        v.id,
        v.verified_at,
        v.status,
        e.name as equipment_name,
        u.name as user_name
      FROM verifications v
      LEFT JOIN equipment e ON v.equipment_id = e.id
      LEFT JOIN users u ON v.verified_by_id = u.id
      ORDER BY v.verified_at DESC
      LIMIT 10
    `);

    const activities = result.rows.map(row => ({
      id: row.id,
      equipmentName: row.equipment_name,
      userName: row.user_name,
      status: row.status,
      timestamp: row.verified_at,
    }));

    res.json(activities);
  } catch (error) {
    console.error('Get recent activity error:', error);
    res.status(500).json({ error: 'Failed to fetch recent activity' });
  }
};
