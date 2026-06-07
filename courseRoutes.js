const express = require("express");
const router = express.Router();
const db = require("../config/db");
const upload = require("../middleware/upload");

/* =========================
   ✅ GET ALL COURSES
========================= */
router.get("/courses", (req, res) => {
  const sql = "SELECT * FROM courses ORDER BY id DESC";

  db.query(sql, (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ error: err.message });
    }
    res.json(result);
  });
});

/* =========================
   ✅ GET FEATURED COURSES  ⭐ FIXED POSITION
========================= */
router.get("/courses/featured", (req, res) => {
  const sql = "SELECT * FROM courses WHERE featured = 1 LIMIT 4";

  db.query(sql, (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ error: err.message });
    }
    res.json(result);
  });
});

/* =========================
   ✅ GET COURSES BY CATEGORY
========================= */
router.get("/courses/category/:category", (req, res) => {
  const sql = "SELECT * FROM courses WHERE category = ?";

  db.query(sql, [req.params.category], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

/* =========================
   ✅ GET SINGLE COURSE  (MUST BE BELOW)
========================= */
router.get("/courses/:id", (req, res) => {
  const sql = "SELECT * FROM courses WHERE id = ?";

  db.query(sql, [req.params.id], (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ error: err.message });
    }

    if (result.length === 0) {
      return res.status(404).json({ message: "Course not found ❌" });
    }

    res.json(result[0]);
  });
});

/* =========================
   ✅ ADD COURSE
========================= */
router.post("/courses", upload.single("image"), (req, res) => {
  const { title, description, category } = req.body;
  const image = req.file ? `/uploads/${req.file.filename}` : null;

  const sql = `
    INSERT INTO courses (title, description, image, category)
    VALUES (?, ?, ?, ?)
  `;

  db.query(sql, [title, description, image, category], (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ error: err.message });
    }

    res.json({
      message: "Course added ✅",
      id: result.insertId,
    });
  });
});

/* =========================
   ✅ UPDATE COURSE
========================= */
router.put("/courses/:id", upload.single("image"), (req, res) => {
  const { title, description, category, featured } = req.body;

  let sql;
  let values;

  if (req.file) {
    const image = `/uploads/${req.file.filename}`;

    sql = `
      UPDATE courses
      SET title = ?, description = ?, category = ?, image = ?, featured = ?
      WHERE id = ?
    `;
    values = [title, description, category, image, featured === "true", req.params.id];

  } else {
    sql = `
      UPDATE courses
      SET title = ?, description = ?, category = ?, featured = ?
      WHERE id = ?
    `;
    values = [title, description, category, featured === "true", req.params.id];
  }

  db.query(sql, values, (err) => {
    if (err) return res.status(500).json({ error: err.message });

    res.json({ message: "Course updated ✅" });
  });
});

/* =========================
   ✅ DELETE COURSE
========================= */
router.delete("/courses/:id", (req, res) => {
  const sql = "DELETE FROM courses WHERE id = ?";

  db.query(sql, [req.params.id], (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ error: err.message });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Course not found ❌" });
    }

    res.json({ message: "Course deleted successfully ✅" });
  });
});
 
module.exports = router;