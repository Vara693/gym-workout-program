import { Router } from 'express';
import { pool } from '../db.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

router.get('/', requireAuth, async (req, res) => {
	const { customer_id, trainer_id } = req.query;
	let sql = 'SELECT * FROM feedback WHERE 1=1';
	const params = [];
	if (customer_id) { sql += ' AND customer_id=?'; params.push(customer_id); }
	if (trainer_id) { sql += ' AND trainer_id=?'; params.push(trainer_id); }
	sql += ' ORDER BY created_at DESC';
	const [rows] = await pool.query(sql, params);
	res.json(rows);
});

router.post('/', requireAuth, async (req, res) => {
	const { customer_id, trainer_id, rating, comments } = req.body || {};
	if (!customer_id || !rating) return res.status(400).json({ error: 'Missing required fields' });
	const [r] = await pool.query('INSERT INTO feedback(customer_id, trainer_id, rating, comments) VALUES (?,?,?,?)', [customer_id, trainer_id || null, rating, comments || null]);
	res.json({ id: r.insertId });
});

router.get('/notifications', requireAuth, async (req, res) => {
	const { customer_id, trainer_id } = req.query;
	let sql = 'SELECT * FROM notifications WHERE 1=1';
	const params = [];
	if (customer_id) { sql += ' AND customer_id=?'; params.push(customer_id); }
	if (trainer_id) { sql += ' AND trainer_id=?'; params.push(trainer_id); }
	sql += ' ORDER BY created_at DESC';
	const [rows] = await pool.query(sql, params);
	res.json(rows);
});

export default router;
