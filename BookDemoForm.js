import { useState } from "react";
import API from "../api";
import "./BookDemoForm.css";

function BookDemoForm({ course, onClose }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    city: "",
    message: ""
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  // ✅ HANDLE INPUT
  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "message" && value.length > 1000) return;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  // ✅ SUBMIT
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.phone) {
      setError("Name, Email & Phone are required");
      return;
    }

    try {
      setLoading(true);
      setError("");

      await API.post("/demo-requests", {
        ...formData,
        course
      });

      setSuccess("Demo booked successfully ✅");

      // reset form
      setFormData({
        name: "",
        email: "",
        phone: "",
        city: "",
        message: ""
      });

      // delay close so user sees message
      setTimeout(() => {
        onClose();
      }, 1500);

    } catch (err) {
      console.log(err);
      setError("Something went wrong ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>

      {/* CLOSE */}
      <button className="bd-close" onClick={onClose}>✖</button>

      {/* HEADER */}
      <h2 className="bd-title">Book Demo Class 🎯</h2>
      {course && <p className="bd-course">{course}</p>}

      {/* ✅ SUCCESS + ERROR */}
      {success && <div className="success-msg">{success}</div>}
      {error && <div className="error-msg">{error}</div>}

      {/* FORM */}
      <form onSubmit={handleSubmit} className="bd-form">

        <label>Name</label>
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
        />

        <label>Email</label>
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={formData.email}
          onChange={handleChange}
        />

        <label>Phone</label>
        <input
          type="text"
          name="phone"
          placeholder="Phone Number"
          value={formData.phone}
          onChange={handleChange}
        />

        <label>City</label>
        <input
          type="text"
          name="city"
          placeholder="Your City"
          value={formData.city}
          onChange={handleChange}
        />

        <label>Message (Optional)</label>
        <textarea
          name="message"
          placeholder="Any requirements..."
          value={formData.message}
          onChange={handleChange}
          maxLength={1000}
          rows={3}
        />

        <small>{formData.message.length}/1000</small>

        <button className="bd-btn" disabled={loading}>
          {loading ? "Submitting..." : "Book Demo"}
        </button>

      </form>
    </div>
  );
}

export default BookDemoForm;