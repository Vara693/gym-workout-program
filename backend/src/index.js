import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { pool } from './db.js';
import authRoutes from './routes/auth.js';
import planRoutes from './routes/plans.js';
import assignRoutes from './routes/assignments.js';
import attendanceRoutes from './routes/attendance.js';
import progressRoutes from './routes/progress.js';
import feedbackRoutes from './routes/feedback.js';
import statsRoutes from './routes/stats.js';

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => res.json({ ok: true }));

app.use('/api/auth', authRoutes);
app.use('/api/plans', planRoutes);
app.use('/api/assignments', assignRoutes);
app.use('/api/attendance', attendanceRoutes);
app.use('/api/progress', progressRoutes);
app.use('/api/feedback', feedbackRoutes);
app.use('/api', statsRoutes);

console.log('Testing database connection...');
console.log('DB_HOST:', process.env.DB_HOST || 'NOT SET');
console.log('DB_USER:', process.env.DB_USER || 'NOT SET');
console.log('DB_NAME:', process.env.DB_NAME || 'NOT SET');
console.log('DB_PASSWORD:', process.env.DB_PASSWORD ? '***SET***' : 'NOT SET');

pool.query('SELECT 1').then(() => {
	console.log('✓ Database connected successfully');
}).catch((err) => {
	console.error('✗ Database connection failed:', err.message);
	console.error('Error code:', err.code);
	if (err.code === 'ER_ACCESS_DENIED_ERROR') {
		console.error('→ Check: Wrong username or password');
	} else if (err.code === 'ECONNREFUSED') {
		console.error('→ Check: MySQL server is not running on', process.env.DB_HOST);
	} else if (err.code === 'ER_BAD_DB_ERROR') {
		console.error('→ Check: Database', process.env.DB_NAME, 'does not exist. Run your SQL script first!');
	}
	console.error('\nTroubleshooting:');
	console.error('1. Is MySQL running? (Check MySQL service)');
	console.error('2. Did you run the SQL script to create gymdb database?');
	console.error('3. Did you create the gym_admin user?');
});

const port = process.env.PORT || 4000;
app.listen(port, () => {
	console.log(`API listening on http://localhost:${port}`);
});
