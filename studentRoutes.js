const express = require("express");
const router = express.Router();
const db = require("../config/db");

/* =========================
   ✅ ADD STUDENT
========================= */
router.post("/", (req, res) => {
  const {
    name,
    email,
    password,
    phone,
    city,
    classLevel,
    subjects
  } = req.body;

  const sql = `
    INSERT INTO students
    (name, email, password, phone, city, classLevel, subjects)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [name, email, password, phone, city, classLevel, subjects],
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.json({
        message: "Student added successfully ✅",
        id: result.insertId
      });
    }
  );
});

/* =========================
   ✅ GET ALL STUDENTS
========================= */
router.get("/", (req, res) => {
  db.query("SELECT * FROM students ORDER BY id DESC", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

/* =========================
   ✅ DELETE
========================= */
router.delete("/:id", (req, res) => {
  db.query("DELETE FROM students WHERE id=?", [req.params.id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Deleted ✅" });
  });
});

/* =========================
   ✅ UPDATE
========================= */
router.put("/:id", (req, res) => {
  const { name, email, phone, city, classLevel, subjects, message, teacherName } = req.body;

  db.query(
    `UPDATE students 
     SET name=?, email=?, phone=?, city=?, classLevel=?, subjects=?, message=?, teacherName=? 
     WHERE id=?`,
    [name, email, phone, city, classLevel, subjects, message, teacherName, req.params.id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Updated ✅" });
    }
  );
});

module.exports = router;