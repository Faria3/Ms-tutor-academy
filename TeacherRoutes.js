const express = require("express");
const router = express.Router();
const db = require("../config/db");
const upload = require("../middleware/upload");

/* =========================
   ✅ GET ALL TEACHERS (ADMIN)
========================= */
router.get("/", (req, res) => {
  const sql = "SELECT * FROM teachers ORDER BY id DESC";

  db.query(sql, (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

/* =========================
   ✅ FEATURED (TOP 4 FOR HOME)
========================= */
router.get("/featured", (req, res) => {
  const sql = "SELECT id, name, subject, description, image, email FROM teachers WHERE featured = 1 LIMIT 4";

  db.query(sql, (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

/* =========================
   ✅ ADD TEACHER (FIXED)
========================= */
router.post("/", upload.single("image"), (req, res) => {
  const { name, email, subject, description, featured } = req.body;  // ✅ add email
  const image = req.file ? `/uploads/${req.file.filename}` : null;

  const sql = `
    INSERT INTO teachers (name, email, subject, description, image, featured)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [name, email || null, subject, description, image, featured === "true"],  // ✅ add email
    (err) => {
      if (err) {
        console.log(err);
        return res.status(500).json(err);
      }
      res.json({ message: "Teacher added ✅" });
    }
  );
});

/* =========================
   ✅ UPDATE TEACHER
========================= */
router.put("/:id", upload.single("image"), (req, res) => {
  const { name, email, subject, description, featured } = req.body;  // ✅ add email

  let sql;
  let values;

  if (req.file) {
    const image = `/uploads/${req.file.filename}`;
    sql = `UPDATE teachers SET name=?, email=?, subject=?, description=?, image=?, featured=? WHERE id=?`;
    values = [name, email || null, subject, description, image, featured === "true", req.params.id];
  } else {
    sql = `UPDATE teachers SET name=?, email=?, subject=?, description=?, featured=? WHERE id=?`;
    values = [name, email || null, subject, description, featured === "true", req.params.id];
  }

  db.query(sql, values, (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Teacher updated ✅" });
  });
});

/* =========================
   ✅ DELETE TEACHER
========================= */
router.delete("/:id", (req, res) => {
  const sql = "DELETE FROM teachers WHERE id = ?";

  db.query(sql, [req.params.id], (err, result) => {
    if (err) return res.status(500).json(err);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Not found" });
    }

    res.json({ message: "Deleted ✅" });
  });
});

module.exports = router;