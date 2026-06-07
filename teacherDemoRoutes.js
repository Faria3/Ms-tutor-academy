const express = require("express");
const router  = express.Router();
const db      = require("../config/db");

// POST — save teacher demo request
router.post("/", (req, res) => {
  const { student_name, student_email, student_phone, student_city, student_message, teacher_name, teacher_email } = req.body;

  const sql = `
    INSERT INTO teacher_demo_requests
    (student_name, student_email, student_phone, student_city, student_message, teacher_name, teacher_email)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(sql, [student_name, student_email, student_phone, student_city || null, student_message || null, teacher_name, teacher_email], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Teacher demo request saved ✅" });
  });
});

// GET — all teacher demo requests (admin)
router.get("/", (req, res) => {
  db.query("SELECT * FROM teacher_demo_requests ORDER BY id DESC", (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(result);
  });
});

// PUT — update status
router.put("/:id", (req, res) => {
  const { status } = req.body;
  db.query("UPDATE teacher_demo_requests SET status = ? WHERE id = ?", [status, req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Status updated ✅" });
  });
});

// DELETE
router.delete("/:id", (req, res) => {
  db.query("DELETE FROM teacher_demo_requests WHERE id = ?", [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Deleted ✅" });
  });
});

module.exports = router;