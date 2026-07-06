import { Router } from 'express';
import { pool } from '../db.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

router.get('/', requireAuth, async (req, res) => {
	const { customer_id } = req.query;
	if (!customer_id) return res.status(400).json({ error: 'customer_id required' });
	const [rows] = await pool.query('SELECT * FROM progress WHERE customer_id=? ORDER BY record_date ASC', [customer_id]);
	res.json(rows);
});

router.post('/', requireAuth, async (req, res) => {
	const { customer_id, record_date, week_no, weight_kg, chest_cm, waist_cm, hips_cm, remarks } = req.body || {};
	if (!customer_id || !record_date) return res.status(400).json({ error: 'Missing required fields' });
	try {
		const [r] = await pool.query(
			'INSERT INTO progress(customer_id, record_date, week_no, weight_kg, chest_cm, waist_cm, hips_cm, remarks) VALUES (?,?,?,?,?,?,?,?)',
			[customer_id, record_date, week_no || null, weight_kg || null, chest_cm || null, waist_cm || null, hips_cm || null, remarks || null]
		);
		res.json({ id: r.insertId });
	} catch (e) {
		if (e.code === 'ER_DUP_ENTRY') return res.status(409).json({ error: 'Already recorded for this date' });
		res.status(500).json({ error: 'Create failed' });
	}
});

export default router;
