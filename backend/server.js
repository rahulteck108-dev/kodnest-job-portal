const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize SQLite Database
const dbPath = path.resolve(__dirname, 'kodnest.db');
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('Error opening database', err.message);
    } else {
        console.log('Connected to the SQLite database.');

        // Create Users Table
        db.run(`CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT,
            email TEXT UNIQUE,
            password TEXT,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )`);

        // Create Applications Table
        db.run(`CREATE TABLE IF NOT EXISTS applications (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER,
            job_title TEXT,
            company TEXT,
            name TEXT,
            email TEXT,
            phone TEXT,
            experience INTEGER,
            status TEXT DEFAULT 'Pending',
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )`);

        // Create Progress Table
        db.run(`CREATE TABLE IF NOT EXISTS progress (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER,
            topic_id TEXT,
            completed BOOLEAN,
            UNIQUE(user_id, topic_id)
        )`);

        // Create Jobs Table
        db.run(`CREATE TABLE IF NOT EXISTS jobs (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT,
            company TEXT,
            location TEXT,
            type TEXT,
            experience TEXT
        )`, (err) => {
            if (!err) {
                // Seed a few static jobs if table is empty
                db.get("SELECT COUNT(*) AS count FROM jobs", (err, row) => {
                    if (row && row.count === 0) {
                        const seedJobs = [
                            ["Frontend Developer", "KodNest", "Bangalore", "Full-time", "0-2 years"],
                            ["Backend Engineer", "TechCorp", "Remote", "Full-time", "3+ years"],
                            ["Data Analyst", "DataGenix", "Mumbai", "Contract", "1-3 years"]
                        ];
                        const stmt = db.prepare("INSERT INTO jobs (title, company, location, type, experience) VALUES (?, ?, ?, ?, ?)");
                        seedJobs.forEach(job => stmt.run(job));
                        stmt.finalize();
                    }
                });
            }
        });
    }
});

// --- Routes ---

// Basic Health Check
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', message: 'KodNest Backend is running' });
});

// Register User
app.post('/api/auth/register', (req, res) => {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({ error: 'All fields are required' });
    }

    const sql = 'INSERT INTO users (name, email, password) VALUES (?, ?, ?)';
    db.run(sql, [name, email, password], function (err) {
        if (err) {
            if (err.message.includes('UNIQUE constraint failed')) {
                return res.status(400).json({ error: 'Email already exists' });
            }
            return res.status(500).json({ error: err.message });
        }
        res.status(201).json({ message: 'User registered successfully', userId: this.lastID });
    });
});

// Login User
app.post('/api/auth/login', (req, res) => {
    const { email, password } = req.body;

    const sql = 'SELECT * FROM users WHERE email = ? AND password = ?';
    db.get(sql, [email, password], (err, user) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        if (!user) {
            return res.status(401).json({ error: 'Invalid email or password' });
        }
        res.json({ message: 'Login successful', user: { id: user.id, name: user.name, email: user.email } });
    });
});

// Reset Password
app.post('/api/auth/reset-password', (req, res) => {
    const { email, newPassword } = req.body;

    if (!email || !newPassword) {
        return res.status(400).json({ error: 'Email and new password are required' });
    }

    const sql = 'UPDATE users SET password = ? WHERE email = ?';
    db.run(sql, [newPassword, email], function (err) {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        if (this.changes === 0) {
            return res.status(404).json({ error: 'User with this email not found' });
        }
        res.json({ message: 'Password reset successfully' });
    });
});

// Submit Job Application
app.post('/api/applications', (req, res) => {
    const { user_id, job_title, company, name, email, phone, experience } = req.body;

    const sql = `INSERT INTO applications (user_id, job_title, company, name, email, phone, experience) 
                 VALUES (?, ?, ?, ?, ?, ?, ?)`;

    db.run(sql, [user_id, job_title, company, name, email, phone, experience], function (err) {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.status(201).json({ message: 'Application submitted successfully', applicationId: this.lastID });
    });
});

// Update/Save Practice Progress
app.post('/api/progress', (req, res) => {
    const { user_id, topic_id, completed } = req.body;

    const sql = `INSERT INTO progress (user_id, topic_id, completed) 
                 VALUES (?, ?, ?) 
                 ON CONFLICT(user_id, topic_id) DO UPDATE SET completed = excluded.completed`;

    db.run(sql, [user_id, topic_id, completed], function (err) {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json({ message: 'Progress saved successfully' });
    });
});

// Get User Progress
app.get('/api/progress/:userId', (req, res) => {
    const userId = req.params.userId;

    const sql = 'SELECT topic_id, completed FROM progress WHERE user_id = ?';
    db.all(sql, [userId], (err, rows) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json(rows);
    });
});

// Get Static Jobs
app.get('/api/jobs', (req, res) => {
    const sql = 'SELECT * FROM jobs';
    db.all(sql, [], (err, rows) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json(rows);
    });
});

// Get Live Jobs (Proxy to Arbeitnow API)
app.get('/api/live-jobs', async (req, res) => {
    try {
        // Using native fetch available in Node.js 18+
        const response = await fetch('https://www.arbeitnow.com/api/job-board-api?search=india');
        const data = await response.json();
        res.json(data);
    } catch (err) {
        console.error('Error fetching live jobs:', err.message);
        res.status(500).json({ data: [] });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
