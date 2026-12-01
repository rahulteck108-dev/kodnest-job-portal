
const express = require("express");
const cors = require("cors");
const sqlite3 = require("sqlite3").verbose();
const path = require("path");
const fs = require("fs");
const bcrypt = require("bcryptjs");

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(cors({
    origin: process.env.FRONTEND_URL || "*"
}));

app.use(express.json());

// SQLite database path
const dbPath =
    process.env.DATABASE_PATH ||
    path.join(__dirname, "kodnest.db");

// Create database directory if required
fs.mkdirSync(path.dirname(dbPath), { recursive: true });

const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error("Database connection error:", err.message);
        process.exit(1);
    }

    console.log("Connected to SQLite database.");
});

// Initialize database tables
const schema = `
CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS applications (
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
);

CREATE TABLE IF NOT EXISTS progress (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    topic_id TEXT,
    completed INTEGER DEFAULT 0,
    UNIQUE(user_id, topic_id)
);

CREATE TABLE IF NOT EXISTS jobs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    company TEXT,
    location TEXT,
    type TEXT,
    experience TEXT
);
`;

db.exec(schema, (err) => {
    if (err) {
        console.error("Table initialization error:", err.message);
        process.exit(1);
    }

    // Seed jobs if the table is empty
    db.get("SELECT COUNT(*) AS count FROM jobs", (err, row) => {
        if (err) {
            console.error("Job count error:", err.message);
            return;
        }

        if (row.count === 0) {
            const jobs = [
                ["Frontend Developer", "KodNest", "Bangalore", "Full-time", "0-2 years"],
                ["Backend Engineer", "TechCorp", "Remote", "Full-time", "3+ years"],
                ["Data Analyst", "DataGenix", "Mumbai", "Contract", "1-3 years"]
            ];

            const stmt = db.prepare(`
                INSERT INTO jobs
                (title, company, location, type, experience)
                VALUES (?, ?, ?, ?, ?)
            `);

            jobs.forEach(job => stmt.run(job));
            stmt.finalize();
        }
    });
});

// Health check
app.get("/api/health", (req, res) => {
    res.json({
        status: "ok",
        message: "KodNest Backend is running"
    });
});

// Register user
app.post("/api/auth/register", async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                error: "All fields are required"
            });
        }

        const normalizedEmail = email.trim().toLowerCase();
        const hashedPassword = await bcrypt.hash(password, 10);

        db.run(
            `INSERT INTO users (name, email, password)
             VALUES (?, ?, ?)`,
            [name.trim(), normalizedEmail, hashedPassword],
            function (err) {
                if (err) {
                    if (err.message.includes("UNIQUE constraint failed")) {
                        return res.status(409).json({
                            error: "Email already exists"
                        });
                    }

                    return res.status(500).json({
                        error: "Registration failed"
                    });
                }

                res.status(201).json({
                    message: "User registered successfully",
                    userId: this.lastID
                });
            }
        );
    } catch (err) {
        console.error("Registration error:", err.message);
        res.status(500).json({ error: "Server error" });
    }
});

// Login user
app.post("/api/auth/login", (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            error: "Email and password are required"
        });
    }

    db.get(
        "SELECT * FROM users WHERE email = ?",
        [email.trim().toLowerCase()],
        async (err, user) => {
            if (err) {
                return res.status(500).json({
                    error: "Login failed"
                });
            }

            if (!user) {
                return res.status(401).json({
                    error: "Invalid email or password"
                });
            }

            try {
                const validPassword = await bcrypt.compare(
                    password,
                    user.password
                );

                if (!validPassword) {
                    return res.status(401).json({
                        error: "Invalid email or password"
                    });
                }

                res.json({
                    message: "Login successful",
                    user: {
                        id: user.id,
                        name: user.name,
                        email: user.email
                    }
                });
            } catch (error) {
                res.status(500).json({
                    error: "Login failed"
                });
            }
        }
    );
});

// Reset password
// NOTE: Replace this with email OTP verification
// before using the application in production.
app.post("/api/auth/reset-password", async (req, res) => {
    const { email, newPassword } = req.body;

    if (!email || !newPassword) {
        return res.status(400).json({
            error: "Email and new password are required"
        });
    }

    try {
        const hashedPassword = await bcrypt.hash(newPassword, 10);

        db.run(
            "UPDATE users SET password = ? WHERE email = ?",
            [hashedPassword, email.trim().toLowerCase()],
            function (err) {
                if (err) {
                    return res.status(500).json({
                        error: "Password reset failed"
                    });
                }

                if (this.changes === 0) {
                    return res.status(404).json({
                        error: "User not found"
                    });
                }

                res.json({
                    message: "Password reset successfully"
                });
            }
        );
    } catch (err) {
        res.status(500).json({
            error: "Password reset failed"
        });
    }
});

// Submit job application
app.post("/api/applications", (req, res) => {
    const {
        user_id,
        job_title,
        company,
        name,
        email,
        phone,
        experience
    } = req.body;

    if (!job_title || !company || !name || !email) {
        return res.status(400).json({
            error: "Required application fields are missing"
        });
    }

    db.run(
        `INSERT INTO applications
         (user_id, job_title, company, name, email, phone, experience)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [
            user_id,
            job_title,
            company,
            name,
            email,
            phone,
            experience
        ],
        function (err) {
            if (err) {
                return res.status(500).json({
                    error: "Application submission failed"
                });
            }

            res.status(201).json({
                message: "Application submitted successfully",
                applicationId: this.lastID
            });
        }
    );
});

// Save practice progress
app.post("/api/progress", (req, res) => {
    const { user_id, topic_id, completed } = req.body;

    if (user_id == null || !topic_id || completed == null) {
        return res.status(400).json({
            error: "user_id, topic_id and completed are required"
        });
    }

    db.run(
        `INSERT INTO progress (user_id, topic_id, completed)
         VALUES (?, ?, ?)
         ON CONFLICT(user_id, topic_id)
         DO UPDATE SET completed = excluded.completed`,
        [user_id, topic_id, completed ? 1 : 0],
        (err) => {
            if (err) {
                return res.status(500).json({
                    error: "Progress save failed"
                });
            }

            res.json({
                message: "Progress saved successfully"
            });
        }
    );
});

// Get user progress
app.get("/api/progress/:userId", (req, res) => {
    db.all(
        "SELECT topic_id, completed FROM progress WHERE user_id = ?",
        [req.params.userId],
        (err, rows) => {
            if (err) {
                return res.status(500).json({
                    error: "Could not retrieve progress"
                });
            }

            res.json(rows);
        }
    );
});

// Get static jobs
app.get("/api/jobs", (req, res) => {
    db.all("SELECT * FROM jobs", [], (err, rows) => {
        if (err) {
            return res.status(500).json({
                error: "Could not retrieve jobs"
            });
        }

        res.json(rows);
    });
});

// Get live jobs
app.get("/api/live-jobs", async (req, res) => {
    try {
        const response = await fetch(
            "https://www.arbeitnow.com/api/job-board-api?search=india"
        );

        if (!response.ok) {
            throw new Error(`API returned ${response.status}`);
        }

        const data = await response.json();
        res.json(data);
    } catch (err) {
        console.error("Live jobs error:", err.message);
        res.status(502).json({
            data: [],
            error: "Live jobs service is temporarily unavailable"
        });
    }
});

// Handle unknown API routes
app.use("/api", (req, res) => {
    res.status(404).json({
        error: "API route not found"
    });
});

// Start server
app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server listening on port ${PORT}`);
});
