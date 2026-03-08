const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const bodyParser = require('body-parser');
const cors = require('cors');
const nodemailer = require('nodemailer');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, '../frontend')));

// SQLite DB setup
const db = new sqlite3.Database('./database.db', (err) => {
    if (err) console.error(err.message);
    else console.log('Connected to SQLite DB.');
});

// Contact form endpoint
app.post('/api/contact', (req, res) => {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
        return res.status(400).json({ error: 'All fields are required.' });
    }

    const stmt = db.prepare('INSERT INTO messages (name, email, message) VALUES (?, ?, ?)');
    stmt.run(name, email, message, function(err) {
        if (err) {
            console.error(err.message);
            return res.status(500).json({ error: 'Database error' });
        }

        // Send email
        let transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: 'yrjamesnz@gmail.com',
                pass: 'jyjj tozl fzth vzqd'
            }
        });

        let mailOptions = {
            from: 'yrjamesnz@gmail.com',
            to: 'yrjamesnz@gmail.com',
            subject: 'New Portfolio Contact Form Submission',
            text: `Name: ${name}\nEmail: ${email}\nMessage: ${message}`
        };

        transporter.sendMail(mailOptions, (error, info) => {
            if (error) console.log(error);
            else console.log('Email sent: ' + info.response);
        });

        res.json({ success: true, message: 'Message sent and saved!' });
    });

    stmt.finalize();
});
/* Admin endpoint to view all messages */
app.get('/api/messages', (req, res) => {
    db.all('SELECT * FROM messages ORDER BY date_submitted DESC', [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});
// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});

