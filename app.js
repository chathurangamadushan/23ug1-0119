const express = require("express");
const path = require("path");
const mysql = require("mysql2/promise");

const app = express();
const PORT = process.env.PORT || 5000;

const DB_HOST = process.env.DB_HOST || "localhost";
const DB_USER = process.env.DB_USER || "user";
const DB_PASSWORD = process.env.DB_PASSWORD || "pass";
const DB_NAME = process.env.DB_NAME || "mydb";

let pool;

async function initDb() {
  pool = await mysql.createPool({
    host: DB_HOST,
    user: DB_USER,
    password: DB_PASSWORD,
    database: DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
  });
  await pool.execute(`CREATE TABLE IF NOT EXISTS counters (
    id INT PRIMARY KEY,
    count INT NOT NULL
  )`);
  const [rows] = await pool.execute("SELECT * FROM counters WHERE id = 1");
  if (rows.length === 0) {
    await pool.execute("INSERT INTO counters (id, count) VALUES (1, 0)");
  }
}

app.use(express.static(path.join(__dirname, "public")));

app.get("/api/status", async (req, res) => {
  try {
    const [rows] = await pool.execute("SELECT count FROM counters WHERE id = 1");
    const count = rows[0]?.count ?? 0;
    res.json({ ok: true, count });
  } catch (e) {
    res.status(500).json({ ok: false, error: e.message });
  }
});

app.post("/api/visit", async (req, res) => {
  try {
    await pool.execute("UPDATE counters SET count = count + 1 WHERE id = 1");
    const [rows] = await pool.execute("SELECT count FROM counters WHERE id = 1");
    res.json({ ok: true, count: rows[0].count });
  } catch (e) {
    res.status(500).json({ ok: false, error: e.message });
  }
});

initDb().then(() => {
  app.listen(PORT, () => {
    console.log(`Frontend running at http://localhost:${PORT}`);
  });
}).catch(err => {
  console.error("DB init failed:", err);
  process.exit(1);
});
