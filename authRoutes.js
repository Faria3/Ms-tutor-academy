const express = require("express");
const router = express.Router();
const db = require("../config/db");
const multer = require("multer");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { auth, adminOnly, JWT_SECRET } = require("../middleware/auth");

const upload = multer({ dest: "uploads/" });
const SALT_ROUNDS = 10;



/* =========================
   TEST ROUTE
========================= */
router.get("/test", (req, res) => {
  res.send("Auth route working ✅");
});

/* =========================
   LOGIN
========================= */
router.post("/login", (req, res) => {
  const { email, password } = req.body;

  db.query("SELECT * FROM users WHERE email = ?", [email], async (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0)
      return res.status(401).json({ message: "User not found ❌" });

    const user = results[0];
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(401).json({ message: "Wrong password ❌" });

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role, name: user.name },
      JWT_SECRET,
      { expiresIn: "8h" }
    );

    res.json({
      message: "Login successful ✅",
      token,
      user: { id: user.id, name: user.name, email: user.email, role: user.role },
    });
  });
});

/* =========================
   GET USERS (admin only)
========================= */
router.get("/users", auth, adminOnly, (req, res) => {
  db.query("SELECT id, name, email, role, status FROM users", (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(result);
  });
});

/* =========================
   UPDATE USER (admin only)
========================= */
router.put("/users/:id", auth, adminOnly, async (req, res) => {
  const { name, email, password } = req.body;

  let sql = "UPDATE users SET name = ?, email = ?";
  let values = [name, email];

  if (password) {
    const hashed = await bcrypt.hash(password, SALT_ROUNDS);
    sql += ", password = ?";
    values.push(hashed);
  }

  sql += " WHERE id = ?";
  values.push(req.params.id);

  db.query(sql, values, (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "User updated ✅" });
  });
});

/* =========================
   CREATE ADMIN
========================= */
router.post("/create-admin", auth, adminOnly, async (req, res) => {
  if (req.user.email !== "hafizmuhammadibrahim838@gmail.com") {
    return res.status(403).json({ message: "Only main admin can create admins ❌" });
  }

  const { name, email, password } = req.body;

  db.query("SELECT * FROM users WHERE email = ?", [email], async (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.length > 0)
      return res.status(400).json({ message: "User already exists ❌" });

    const hashed = await bcrypt.hash(password, SALT_ROUNDS);

    db.query(
      "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, 'admin')",
      [name, email, hashed],
      (err) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: "Admin created ✅" });
      }
    );
  });
});

/* =========================
   DELETE USER (admin only)
========================= */
router.delete("/users/:id", auth, adminOnly, (req, res) => {
  db.query("SELECT * FROM users WHERE id = ?", [req.params.id], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0)
      return res.status(404).json({ message: "User not found ❌" });
    if (results[0].email === "hafizmuhammadibrahim838@gmail.com")
      return res.status(403).json({ message: "Cannot delete main admin ❌" });

    db.query("DELETE FROM users WHERE id = ?", [req.params.id], (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: "User deleted ✅" });
    });
  });
});

/* =========================
   CHANGE PASSWORD (admin only)
========================= */
router.put("/change-password/:id", auth, adminOnly, async (req, res) => {
  const { oldPassword, newPassword } = req.body;

  db.query("SELECT * FROM users WHERE id = ?", [req.params.id], async (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0)
      return res.status(404).json({ message: "User not found ❌" });

    const user = results[0];
    const isMatch = await bcrypt.compare(oldPassword, user.password);
    if (!isMatch)
      return res.status(401).json({ message: "Wrong old password ❌" });

    const hashed = await bcrypt.hash(newPassword, SALT_ROUNDS);
    db.query("UPDATE users SET password = ? WHERE id = ?", [hashed, user.id], (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: "Password updated ✅" });
    });
  });
});

/* =========================
   BOOK DEMO
========================= */
router.post("/book-demo", (req, res) => {
  const { name, email, phone, course, city, message } = req.body;

  const sql = `
    INSERT INTO demo_requests (name, email, phone, course, city, message)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  db.query(sql, [name, email, phone, course || null, city || null, message || null], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Demo request saved ✅" });
  });
});

/* =========================
   GET DEMO REQUESTS (admin only)
========================= */
router.get("/demo-requests", auth, adminOnly, (req, res) => {
  db.query("SELECT * FROM demo_requests ORDER BY id DESC", (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(result);
  });
});



/* =========================
   VERIFY TOKEN
========================= */
router.get("/verify-token", auth, (req, res) => {
  res.json({ valid: true, user: req.user });
});

module.exports = router;