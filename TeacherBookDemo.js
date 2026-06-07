import { useState } from "react";
import API from "../api";
import "./BookDemoForm.css"; // reuse same styles

function TeacherBookDemo({ teacher, onClose }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    city: "",
    message: ""
  });

  const [error, setError]     = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "message" && value.length > 1000) return;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

const handleSubmit = async (e) => {
  e.preventDefault();

  if (!formData.name || !formData.email || !formData.phone) {
    setError("Name, Email & Phone are required");
    return;
  }

  try {
    setLoading(true);
    setError("");

    // 1️⃣ Save to admin panel (ALWAYS - this must succeed)
    await API.post("/teacher-demo-requests", {
      student_name:    formData.name,
      student_email:   formData.email,
      student_phone:   formData.phone,
      student_city:    formData.city,
      student_message: formData.message,
      teacher_name:    teacher.name,
      teacher_email:   teacher.email,
    });

    // 2️⃣ Try sending email (optional - won't break form if fails)
    if (teacher.email) {
      try {
        await API.post("/send-demo-email", {
          studentName:    formData.name,
          studentEmail:   formData.email,
          studentPhone:   formData.phone,
          studentCity:    formData.city,
          studentMessage: formData.message,
          teacherEmail:   teacher.email,
          teacherName:    teacher.name,
        });
      } catch (emailErr) {
        // Email failed but that's okay — admin panel already has the request
        console.warn("Email not sent but request saved:", emailErr.message);
      }
    }

    // ✅ Always show success if DB save worked
    setSuccess(`Demo request sent successfully! We will contact you soon ✅`);
    setFormData({ name: "", email: "", phone: "", city: "", message: "" });
    setTimeout(() => { onClose(); }, 1800);

  } catch (err) {
    // Only fails if DB save itself failed
    console.error(err);
    setError("Something went wrong. Please try again ❌");
  } finally {
    setLoading(false);
  }
};
  return (
    <div className="bd-drawer">

      {/* CLOSE */}
      <button className="bd-close" onClick={onClose}>✖</button>

      {/* HEADER */}
      <h2 className="bd-title">Book Demo with Teacher 👩‍🏫</h2>

      {/* TEACHER INFO */}
      <div className="bd-teacher-info">
        <div className="bd-teacher-avatar">
          {teacher.name?.charAt(0).toUpperCase()}
        </div>
        <div>
          <p className="bd-teacher-name">{teacher.name}</p>
          <p className="bd-teacher-subject">{teacher.subject}</p>
        </div>
      </div>

      {success && <div className="success-msg">{success}</div>}
      {error   && <div className="error-msg">{error}</div>}

      {/* FORM */}
      <form onSubmit={handleSubmit} className="bd-form">

        <label>Your Name</label>
        <input
          type="text"
          name="name"
          placeholder="Full name"
          value={formData.name}
          onChange={handleChange}
        />

        <label>Email</label>
        <input
          type="email"
          name="email"
          placeholder="Your email address"
          value={formData.email}
          onChange={handleChange}
        />

        <label>Phone</label>
        <input
          type="text"
          name="phone"
          placeholder="Phone number"
          value={formData.phone}
          onChange={handleChange}
        />

        <label>City</label>
        <input
          type="text"
          name="city"
          placeholder="Your city"
          value={formData.city}
          onChange={handleChange}
        />

        <label>Message (Optional)</label>
        <textarea
          name="message"
          placeholder="Any specific topics or requirements..."
          value={formData.message}
          onChange={handleChange}
          maxLength={1000}
          rows={3}
        />
        <small>{formData.message.length}/1000</small>

        <button className="bd-btn" disabled={loading}>
          {loading ? "Sending..." : "Send Demo Request"}
        </button>

      </form>
    </div>
  );
}

export default TeacherBookDemo;