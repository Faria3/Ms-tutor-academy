// routes/emailRoutes.js
const express = require("express");
const router  = express.Router();
const nodemailer = require("nodemailer");

router.post("/send-demo-email", async (req, res) => {
  const {
    studentName,
    studentEmail,
    studentPhone,
    studentCity,
    studentMessage,
    teacherEmail,
    teacherName,
  } = req.body;

  if (!studentName || !studentEmail || !studentPhone || !teacherEmail) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // ── Only Teacher Email ──
    await transporter.sendMail({
      from: `"Online Academy" <${process.env.EMAIL_USER}>`,
      to: teacherEmail,
      subject: `📚 New Demo Request — ${teacherName}`,
      html: `
        <div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;
                    border:1px solid #e2e8f0;border-radius:10px;overflow:hidden">
          <div style="background:#4f46e5;padding:24px;color:white;text-align:center">
            <h2 style="margin:0">New Demo Request 📩</h2>
            <p style="margin:6px 0 0;opacity:.85">A student wants to book a demo with you</p>
          </div>
          <div style="padding:28px">
            <table style="width:100%;border-collapse:collapse;font-size:15px">
              <tr>
                <td style="padding:10px 12px;font-weight:bold;color:#475569;width:130px">Student</td>
                <td style="padding:10px 12px;color:#1e293b">${studentName}</td>
              </tr>
              <tr style="background:#f8fafc">
                <td style="padding:10px 12px;font-weight:bold;color:#475569">Email</td>
                <td style="padding:10px 12px;color:#1e293b">${studentEmail}</td>
              </tr>
              <tr>
                <td style="padding:10px 12px;font-weight:bold;color:#475569">Phone</td>
                <td style="padding:10px 12px;color:#1e293b">${studentPhone}</td>
              </tr>
              <tr style="background:#f8fafc">
                <td style="padding:10px 12px;font-weight:bold;color:#475569">City</td>
                <td style="padding:10px 12px;color:#1e293b">${studentCity || "—"}</td>
              </tr>
              <tr>
                <td style="padding:10px 12px;font-weight:bold;color:#475569">Message</td>
                <td style="padding:10px 12px;color:#1e293b">${studentMessage || "No message"}</td>
              </tr>
            </table>
            <div style="margin-top:24px;padding:16px;background:#eff6ff;
                        border-radius:8px;text-align:center">
              <p style="margin:0;color:#4f46e5;font-weight:600;font-size:15px">
                Please contact: ${studentEmail} &nbsp;|&nbsp; ${studentPhone}
              </p>
            </div>
          </div>
          <div style="background:#f1f5f9;padding:14px;text-align:center;
                      color:#94a3b8;font-size:12px">
            Online Academy — Automated Teacher Notification
          </div>
        </div>
      `,
    });

    res.json({ success: true });

  } catch (err) {
    console.error("Email error:", err);
    res.status(500).json({ error: "Failed to send email", detail: err.message });
  }
});

module.exports = router;