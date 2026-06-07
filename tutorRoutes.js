const express = require("express");
const router = express.Router();
const db = require("../config/db");


// ✅ ADD REQUEST
router.post("/", (req, res) => {
  const { name, phone, email, class: studentClass, city, message } = req.body;

  db.query(
    "INSERT INTO tutor_requests (name, phone, email, class, city, message) VALUES (?, ?, ?, ?, ?, ?)",
    [name, phone, email, studentClass, city, message],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Saved ✅" });
    }
  );
});


// ✅ GET ALL
router.get("/", (req, res) => {
  db.query("SELECT * FROM tutor_requests ORDER BY id DESC", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});


// ✅ DELETE
router.delete("/:id", (req, res) => {
  db.query("DELETE FROM tutor_requests WHERE id=?", [req.params.id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Deleted ✅" });
  });
});


// ✅ UPDATE STATUS
router.put("/:id/status", (req, res) => {
  const { status } = req.body;

  db.query(
    "UPDATE tutor_requests SET status=? WHERE id=?",
    [status, req.params.id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Status updated ✅" });
    }
  );
});


// ✅ ADD TO STUDENTS (FIXED PATH)
router.post("/:id/add-to-students", (req, res) => {
  const id = req.params.id;

  db.query("SELECT * FROM tutor_requests WHERE id=?", [id], (err, result) => {
    if (err) return res.status(500).json(err);

    const student = result[0];
    if (!student) return res.status(404).json({ message: "Not found" });

    // insert into students
    db.query(
      `INSERT INTO students (name, email, phone, city, classLevel, subjects)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        student.name,
        student.email,
        student.phone,
        student.city,
        student.class, 
        "",
        student.message
      ],
      (err) => {
        if (err) return res.status(500).json(err);

        // ✅ UPDATE STATUS INSTEAD OF DELETE
        db.query(
          "UPDATE tutor_requests SET status='added' WHERE id=?",
          [id],
          (err) => {
            if (err) return res.status(500).json(err);

            res.json({ message: "Added + status updated ✅" });
          }
        );
      }
    );
  });
});

module.exports = router;