const express = require("express");
const router = express.Router();
const db = require("../config/db");

/* =========================
   ✅ ADD DEMO REQUEST
========================= */
router.post("/", (req, res) => {
  const { name, email, phone, course, city, message } = req.body;

  if (!name || !email || !phone) {
    return res.status(400).json({ message: "Required fields missing" });
  }

  const sql = `
    INSERT INTO demo_requests (name, email, phone, course, city, message)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [name, email, phone, course || null, city || null, message || null],
    (err) => {
      if (err) {
        console.log("ADD ERROR:", err);
        return res.status(500).json({ message: "Database error" });
      }

      res.json({ message: "Demo request saved ✅" });
    }
  );
});

/* =========================
   ✅ GET ALL REQUESTS
========================= */
router.get("/", (req, res) => {
  const sql = "SELECT * FROM demo_requests ORDER BY id DESC";

  db.query(sql, (err, result) => {
    if (err) {
      console.log("FETCH ERROR:", err);
      return res.status(500).json({ message: "Database error" });
    }

    res.json(result);
  });
});

/* =========================
   ✅ DELETE REQUEST
========================= */
router.delete("/:id", (req, res) => {
  const { id } = req.params;

  db.query(
    "DELETE FROM demo_requests WHERE id = ?",
    [id],
    (err) => {
      if (err) {
        console.log("DELETE ERROR:", err);
        return res.status(500).json({ message: "Delete failed" });
      }

      res.json({ message: "Deleted successfully ✅" });
    }
  );
});

/* =========================
   ✅ UPDATE STATUS
========================= */
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  if (!status) {
    return res.status(400).json({ message: "Status is required" });
  }

  db.query(
    "UPDATE demo_requests SET status = ? WHERE id = ?",
    [status, id],
    (err) => {
      if (err) {
        console.log("UPDATE ERROR:", err);
        return res.status(500).json({ message: "Update failed" });
      }

      res.json({ message: "Status updated successfully ✅" });
    }
  );
});

module.exports = router;