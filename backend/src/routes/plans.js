import { Router } from 'express';
import { pool } from '../db.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

router.get('/workout', requireAuth, async (req, res) => {
	const [rows] = await pool.query('SELECT * FROM workout_plan ORDER BY created_at DESC');
	res.json(rows);
});

router.post('/workout', requireAuth, async (req, res) => {
	const { plan_name, duration_weeks, difficulty, goal, description } = req.body || {};
	if (!plan_name) return res.status(400).json({ error: 'plan_name required' });
	try {
		const [r] = await pool.query(
			'INSERT INTO workout_plan(plan_name, duration_weeks, difficulty, goal, description) VALUES (?,?,?,?,?)',
			[plan_name, duration_weeks || 4, difficulty || 'beginner', goal || 'fitness', description || null]
		);
		res.json({ id: r.insertId });
	} catch (e) {
		if (e.code === 'ER_DUP_ENTRY') return res.status(409).json({ error: 'Duplicate plan name' });
		res.status(500).json({ error: 'Create failed' });
	}
});

router.put('/workout/:id', requireAuth, async (req, res) => {
	const { id } = req.params;
	const { plan_name, duration_weeks, difficulty, goal, description } = req.body || {};
	await pool.query('UPDATE workout_plan SET plan_name=?, duration_weeks=?, difficulty=?, goal=?, description=? WHERE workout_id=?', [plan_name, duration_weeks, difficulty, goal, description, id]);
	res.json({ ok: true });
});

router.delete('/workout/:id', requireAuth, async (req, res) => {
	const { id } = req.params;
	await pool.query('DELETE FROM workout_plan WHERE workout_id=?', [id]);
	res.json({ ok: true });
});

router.get('/diet', requireAuth, async (req, res) => {
	const [rows] = await pool.query('SELECT * FROM diet_plan ORDER BY created_at DESC');
	res.json(rows);
});

router.post('/diet', requireAuth, async (req, res) => {
	const { plan_name, calories, goal, description } = req.body || {};
	if (!plan_name || !calories) return res.status(400).json({ error: 'plan_name and calories required' });
	try {
		const [r] = await pool.query('INSERT INTO diet_plan(plan_name, calories, goal, description) VALUES (?,?,?,?)', [plan_name, calories, goal || 'fitness', description || null]);
		res.json({ id: r.insertId });
	} catch (e) {
		if (e.code === 'ER_DUP_ENTRY') return res.status(409).json({ error: 'Duplicate plan name' });
		res.status(500).json({ error: 'Create failed' });
	}
});

router.put('/diet/:id', requireAuth, async (req, res) => {
	const { id } = req.params;
	const { plan_name, calories, goal, description } = req.body || {};
	await pool.query('UPDATE diet_plan SET plan_name=?, calories=?, goal=?, description=? WHERE diet_id=?', [plan_name, calories, goal, description, id]);
	res.json({ ok: true });
});

router.delete('/diet/:id', requireAuth, async (req, res) => {
	const { id } = req.params;
	await pool.query('DELETE FROM diet_plan WHERE diet_id=?', [id]);
	res.json({ ok: true });
});

export default router;
