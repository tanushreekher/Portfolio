import express from "express";
import mysql from "mysql2";
import dotenv from "dotenv";
import cors from "cors";
import bodyParser from "body-parser";

dotenv.config();
console.log("ENV:", process.env.DB_USER, process.env.DB_PASSWORD);

const app = express();
const PORT = 5001;

app.use(
  cors({
    origin: "http://localhost:3000", // React dev server
    methods: ["POST", "GET"],
    credentials: true,
  })
);
app.use(bodyParser.json());

// 🔌 MySQL connection
const connection = mysql.createConnection({
  host: "localhost",
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: "portfolio",
});

connection.connect((err) => {
  if (err) throw err;
  console.log("Connected to MySQL DB");
});

// 📩 POST route to receive form data
app.post("/api/submit", (req, res) => {
  const { name, email, subject, message } = req.body;

  const sql = "INSERT INTO contact_submissions (name, email, subject, message) VALUES (?, ?, ?, ?)";
  connection.query(sql, [name, email, subject, message], (err, result) => {
    if (err) {
      console.error("Error saving data:", err);
      return res.status(500).json({ success: false, message: "Failed to save data." });
    }
    res.json({ success: true, message: "Form submitted successfully!" });
  });
});
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

