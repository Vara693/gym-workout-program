import { Router } from 'express';
import { pool } from '../db.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

router.get('/', requireAuth, async (req, res) => {
	const { customer_id, date } = req.query;
	let sql = 'SELECT * FROM attendance WHERE 1=1';
	const params = [];
	if (customer_id) { sql += ' AND customer_id=?'; params.push(customer_id); }
	if (date) { sql += ' AND attendance_date=?'; params.push(date); }
	sql += ' ORDER BY attendance_date DESC';
	const [rows] = await pool.query(sql, params);
	res.json(rows);
});

router.post('/', requireAuth, async (req, res) => {
	const { customer_id, trainer_id, attendance_date, session, status } = req.body || {};
	if (!customer_id || !attendance_date) return res.status(400).json({ error: 'Missing required fields' });
	try {
		const [r] = await pool.query(
			'INSERT INTO attendance(customer_id, trainer_id, attendance_date, session, status) VALUES (?,?,?,?,?)',
			[customer_id, trainer_id || null, attendance_date, session || 'morning', status || 'present']
		);
		res.json({ id: r.insertId });
	} catch (e) {
		if (e.code === 'ER_DUP_ENTRY') return res.status(409).json({ error: 'Already marked for this session' });
		res.status(500).json({ error: 'Create failed' });
	}
});

export default router;
