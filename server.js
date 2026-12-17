const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

// Connect to SQLite database
const db = new sqlite3.Database("restaurant.db", (err) => {
    if (err) {
        console.error("Database connection error:", err.message);
    } else {
        console.log("Connected to SQLite database.");
    }
});

// Create tables if not exist
db.serialize(() => {

    db.run(`CREATE TABLE IF NOT EXISTS reservations (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        email TEXT,
        phone TEXT,
        people INTEGER,
        date TEXT,
        message TEXT
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS contact_messages (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        email TEXT,
        phone TEXT,
        subject TEXT,
        message TEXT
    )`);

});

// ============================
// 🔹 Reservation API
// ============================

app.post("/reserve", (req, res) => {

    const { name, email, phone, people, date, message } = req.body;

    const sql = `INSERT INTO reservations 
    (name, email, phone, people, date, message)
    VALUES (?, ?, ?, ?, ?, ?)`;

    db.run(sql, [name, email, phone, people, date, message], function(err) {
        if (err) {
            console.error(err.message);
            return res.send("❌ Error saving reservation");
        }
        res.send("✅ Reservation Successful!");
    });

});

// ============================
// 🔹 Contact API
// ============================

app.post("/contact", (req, res) => {

    const { fname, femail, fphone, subject, message } = req.body;

    const sql = `INSERT INTO contact_messages 
    (name, email, phone, subject, message)
    VALUES (?, ?, ?, ?, ?)`;

    db.run(sql, [fname, femail, fphone, subject, message], function(err) {
        if (err) {
            console.error(err.message);
            return res.send("❌ Error saving message");
        }
        res.send("✅ Message Sent Successfully!");
    });

});

// ============================
// 🔹 Start Server
// ============================

app.listen(3000, () => {
    console.log("🚀 Server running on http://localhost:3000");
});