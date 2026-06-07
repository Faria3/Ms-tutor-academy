require("dotenv").config();
const express = require("express");
const cors = require("cors");
const app = express();

console.log("🔥 Server IS RUNNING");
// MIDDLEWARE
app.use(cors());
app.use(express.json());

// DB
const db = require("./config/db");

// ROUTES (IMPORT)
const authRoutes = require("./routes/authRoutes");
const courseRoutes = require("./routes/courseRoutes");
const teacherRoutes = require("./routes/TeacherRoutes");
const studentRoutes = require("./routes/studentRoutes");
const adminRoutes = require("./routes/adminRoutes");
const tutorRoutes = require("./routes/tutorRoutes");
const tutorAppRoutes = require("./routes/tutorApplicationRoutes");
const demoRoutes = require("./routes/demoRoutes"); 
const teacherDemoRoutes = require("./routes/teacherDemoRoutes"); 
const emailRoutes = require("./routes/emailRoutes");



// ROUTES (USE)
app.use("/api", tutorAppRoutes);           // register tutor
app.use("/api", adminRoutes);              // admin actions
app.use("/api", authRoutes);               // login etc
app.use("/api", courseRoutes);
app.use("/api/teachers", teacherRoutes);
app.use("/api/students", studentRoutes);
app.use("/api/tutor-requests", tutorRoutes);
app.use("/api/demo-requests", demoRoutes); 
app.use("/api/teacher-demo-requests", teacherDemoRoutes);    
app.use("/api", emailRoutes);            // email sending

// TEST
app.get("/", (req, res) => {
  res.send("Backend running 🚀");
});

// STATS
app.get("/api/stats", (req, res) => {
  const stats = {};

  db.query("SELECT COUNT(*) AS count FROM users WHERE role='student'", (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    stats.students = result[0].count;

    db.query("SELECT COUNT(*) AS count FROM users WHERE role='teacher'", (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      stats.teachers = result[0].count;

      db.query("SELECT COUNT(*) AS count FROM courses", (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        stats.courses = result[0].count;

        res.json(stats);
      });
    });
  });
});

// STATIC FILES
app.use("/uploads", express.static("uploads"));

// START SERVER
app.listen(5000, () => {
  console.log("✅ Server running on port 5000");
});