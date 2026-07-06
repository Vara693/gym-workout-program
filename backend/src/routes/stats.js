import { Router } from 'express';
import { pool } from '../db.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

router.get('/stats/overview', requireAuth, async (req, res) => {
	try {
		const [[{ totalMembers }]] = await pool.query('SELECT COUNT(*) as totalMembers FROM customer');
		const [[{ totalTrainers }]] = await pool.query('SELECT COUNT(*) as totalTrainers FROM trainer');
		const [[{ attendanceToday }]] = await pool.query('SELECT COUNT(*) as attendanceToday FROM attendance WHERE attendance_date = CURDATE()');
		const [[{ avgBmi }]] = await pool.query('SELECT ROUND(AVG(bmi),2) as avgBmi FROM progress');
		res.json({ totalMembers, totalTrainers, attendanceToday, avgBmi });
	} catch (e) {
		console.error(e);
		res.status(500).json({ error: 'Failed to get stats' });
	}
});

router.get('/rewards/:customer_id', requireAuth, async (req, res) => {
	const { customer_id } = req.params;
	const [[row]] = await pool.query('SELECT * FROM reward_points WHERE customer_id=?', [customer_id]);
	res.json(row || { customer_id, points: 0 });
});

router.get('/audit', requireAuth, async (req, res) => {
	const [rows] = await pool.query('SELECT * FROM audit_log ORDER BY event_time DESC LIMIT 200');
	res.json(rows);
});

router.get('/views/member-info', requireAuth, async (req, res) => {
	const [rows] = await pool.query('SELECT * FROM MemberInfo');
	res.json(rows);
});

router.get('/views/top-performers', requireAuth, async (req, res) => {
	const [rows] = await pool.query('SELECT * FROM TopPerformers ORDER BY weight_loss DESC');
	res.json(rows);
});

router.get('/summary/:customer_id', requireAuth, async (req, res) => {
	const { customer_id } = req.params;
	try {
		const [rows] = await pool.query('CALL GetMemberSummary(?)', [customer_id]);
		// mysql2 returns multiple result sets for CALL; first set is rows[0]
		res.json(rows?.[0]?.[0] || {});
	} catch (e) {
		console.error(e);
		res.status(500).json({ error: 'Failed to get summary' });
	}
});

export default router;
