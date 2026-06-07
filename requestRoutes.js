// const express = require("express");
// const router = express.Router();
// const db = require("../config/db");

// /* =========================
//    ✅ CREATE REQUEST
// ========================= */
// router.post("/", (req, res) => {
//   const {
//     name,
//     email,
//     phone,
//     subject,
//     mode,
//     teacherName,
//     teacherEmail
//   } = req.body;

//   const sql = `
//     INSERT INTO demo_requests 
//     (name, email, phone, subject, mode, teacherName, teacherEmail)
//     VALUES (?, ?, ?, ?, ?, ?, ?)
//   `;

//   db.query(
//     sql,
//     [name, email, phone, subject, mode, teacherName, teacherEmail],
//     (err, result) => {
//       if (err) return res.status(500).json({ error: err.message });

//       res.json({
//         message: "Request created successfully ✅",
//         id: result.insertId
//       });
//     }
//   );
// });

// /* =========================
//    ✅ GET ALL REQUESTS
// ========================= */
// router.get("/", (req, res) => {
//   const sql = "SELECT * FROM demo_requests ORDER BY id DESC";

//   db.query(sql, (err, results) => {
//     if (err) return res.status(500).json({ error: err.message });

//     res.json(results);
//   });
// });

// module.exports = router;