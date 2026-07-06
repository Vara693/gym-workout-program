import { Router } from 'express';
import { pool } from '../db.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

router.post('/assign', requireAuth, async (req, res) => {
	const { customer_id, trainer_id, workout_id, diet_id, start_date, end_date } = req.body || {};
	if (!customer_id || !workout_id || !diet_id || !start_date) return res.status(400).json({ error: 'Missing required fields' });
	try {
		await pool.query('CALL AssignPlan(?,?,?,?,?,?)', [customer_id, trainer_id || null, workout_id, diet_id, start_date, end_date || null]);
		return res.json({ ok: true });
	} catch (e) {
		console.error(e);
		return res.status(500).json({ error: 'Assignment failed' });
	}
});

export default router;
