const express = require("express");
const router = express.Router();
const db = require("../config/db");
const multer = require("multer");

// ================= FILE UPLOAD CONFIG =================
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

// ================= POST: REGISTER TEACHER =================
router.post(
  "/register-teacher",
  upload.fields([
    { name: "documents" },
    { name: "photo" },
    { name: "cnicImage" },
  ]),
  (req, res) => {
    try {
      const f = req.body;
      const files = req.files;

      console.log("AGREE VALUE:", f.agree);

      const data = {
        name: f.name,
        phone: f.phone,
        altPhone: f.altPhone,
        cnic: f.cnic,
        cnicIssue: f.cnicIssue,
        city: f.city,
        area: f.area,
        address: f.address,
        dob: f.dob,
        email: f.email,
        gender: f.gender,
        religion: f.religion,
        registrationDate: f.registrationDate,
        qualification: f.qualification,
        bio: f.bio,
        prefArea: f.prefArea,
        prefClass: f.prefClass,
        preferredTime: f.preferredTime,
        experience: f.experience,
        maslak: f.maslak,
        zoom: f.zoom,
        laptop: f.laptop,
        bankDetails: f.bankDetails,

        // ✅ FIX BOOLEAN
        agree:
          f.agree === "on" ||
          f.agree === "true" ||
          f.agree === true
            ? 1
            : 0,

        // ✅ FILES
        documents: files?.documents?.[0]?.filename || null,
        photo: files?.photo?.[0]?.filename || null,
        cnicImage: files?.cnicImage?.[0]?.filename || null,
      };

      const sql = "INSERT INTO tutor_applications SET ?";

      db.query(sql, data, (err) => {
        if (err) {
          console.log("INSERT ERROR:", err);
          return res.status(500).json({ error: err });
        }

        res.json({ message: "Application submitted successfully" });
      });
    } catch (err) {
      console.log("SERVER ERROR:", err);
      res.status(500).json({ error: err });
    }
  }
);

// ================= GET: ALL TEACHERS =================
// ================= GET: ALL APPLICATIONS =================
router.get("/tutor-applications", (req, res) => {
  const sql = "SELECT * FROM tutor_applications ORDER BY id DESC";

  db.query(sql, (err, result) => {
    if (err) {
      console.log("FETCH ERROR:", err);
      return res.status(500).json({ error: "Fetch failed" });
    }

    res.json(result);
  });
});
// ================= APPROVE =================
router.put("/approve-teacher/:id", (req, res) => {
  const { id } = req.params;

  const sql =
    "UPDATE tutor_applications SET status = 'approved' WHERE id = ?";

  db.query(sql, [id], (err) => {
    if (err) {
      console.log("APPROVE ERROR:", err);
      return res.status(500).json(err);
    }

    res.json({ message: "Teacher approved" });
  });
});

// ================= REJECT =================
router.put("/reject-teacher/:id", (req, res) => {
  const { id } = req.params;

  const sql =
    "UPDATE tutor_applications SET status = 'rejected' WHERE id = ?";

  db.query(sql, [id], (err) => {
    if (err) {
      console.log("REJECT ERROR:", err);
      return res.status(500).json(err);
    }

    res.json({ message: "Teacher rejected" });
  });
});

// ================= DELETE =================
router.delete("/delete-teacher/:id", (req, res) => {
  const { id } = req.params;

  const sql = "DELETE FROM tutor_applications WHERE id = ?";

  db.query(sql, [id], (err) => {
    if (err) {
      console.log("DELETE ERROR:", err);
      return res.status(500).json(err);
    }

    res.json({ message: "Application deleted" });
  });
}); 



module.exports = router;