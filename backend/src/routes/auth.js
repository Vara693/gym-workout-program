import { Router } from 'express';
import { pool } from '../db.js';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';

const router = Router();

async function getRoleId(roleName) {
	const [rows] = await pool.query('SELECT role_id FROM role WHERE role_name = ?', [roleName]);
	if (!rows.length) throw new Error('Invalid role');
	return rows[0].role_id;
}

router.post('/register', async (req, res) => {
	const { role, email, password, name, age, gender, specialization, experience_years, phone, dob, height_cm, weight_kg, goal, batch } = req.body || {};
	if (!role || !email || !password || !name) return res.status(400).json({ error: 'Missing required fields' });
	const conn = await pool.getConnection();
	try {
		await conn.beginTransaction();
		const roleId = await getRoleId(role);
		const hash = await bcrypt.hash(password, 10);
		const [loginResult] = await conn.query('INSERT INTO login(username, password, role_id) VALUES(?,?,?)', [email, hash, roleId]);
		const loginId = loginResult.insertId;
		if (role === 'trainer') {
			await conn.query(
				'INSERT INTO trainer(login_id, name, age, gender, specialization, experience_years, phone, email) VALUES (?,?,?,?,?,?,?,?)',
				[loginId, name, age || null, gender || 'O', specialization || null, experience_years ? parseInt(experience_years) : 0, phone || null, email]
			);
		} else if (role === 'member') {
			await conn.query(
				'INSERT INTO customer(login_id, name, dob, gender, phone, email, height_cm, weight_kg, goal, batch) VALUES (?,?,?,?,?,?,?,?,?,?)',
				[loginId, name, dob || null, gender || 'O', phone || null, email, height_cm ? parseFloat(height_cm) : null, weight_kg ? parseFloat(weight_kg) : null, goal || 'fitness', batch || null]
			);
		}
		await conn.commit();
		return res.json({ ok: true });
	} catch (e) {
		await conn.rollback();
		if (e && e.code === 'ER_DUP_ENTRY') return res.status(409).json({ error: 'Email already exists' });
		console.error('Registration error:', e.message || e);
		console.error('Full error:', e);
		return res.status(500).json({ error: e.message || 'Registration failed' });
	} finally {
		conn.release();
	}
});

router.post('/login', async (req, res) => {
	const { email, password } = req.body || {};
	if (!email || !password) return res.status(400).json({ error: 'Missing email or password' });
	try {
		const [rows] = await pool.query(
			`SELECT l.login_id, l.username, l.password, r.role_name,
				COALESCE(t.name, c.name) as display_name
			 FROM login l
			 JOIN role r ON r.role_id = l.role_id
			 LEFT JOIN trainer t ON t.login_id = l.login_id
			 LEFT JOIN customer c ON c.login_id = l.login_id
			 WHERE l.username = ?`,
			[email]
		);
		if (!rows.length) return res.status(401).json({ error: 'Invalid credentials' });
		const row = rows[0];
		const ok = await bcrypt.compare(password, row.password);
		if (!ok) return res.status(401).json({ error: 'Invalid credentials' });
		const token = jwt.sign({ sub: row.login_id, role: row.role_name, name: row.display_name || email }, process.env.JWT_SECRET, { expiresIn: '12h' });
		return res.json({ id: row.login_id, name: row.display_name || email, role: row.role_name, token });
	} catch (e) {
		console.error(e);
		return res.status(500).json({ error: 'Login failed' });
	}
});

export default router;
