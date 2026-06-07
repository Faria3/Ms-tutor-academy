import { useState } from "react";
import API from "../api"; // ✅ IMPORTANT
import "./FindTutor.css";

function FindTutor({ isPopup = false, onClose }) {
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    class: "",
    city: "",
    message: "",
  });

  // ================= CHANGE =================
  const handleChange = (e) => {
    const { name, value } = e.target;
    let val = value;

    if (name === "name") {
      val = val.replace(/[^A-Za-z\s]/g, "").slice(0, 50);
    }

    if (name === "phone") {
      val = val.replace(/\D/g, "").slice(0, 20);
    }

    if (name === "city") {
      val = val.replace(/[^A-Za-z\s]/g, "").slice(0, 50);
    }

    if (name === "class") {
      val = val.slice(0, 50);
    }

    if (name === "message") {
      val = val.slice(0, 300);
    }

    setForm({ ...form, [name]: val });
  };

  // ================= SUBMIT =================
  const handleSubmit = async () => {
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (
      !form.name ||
      !form.phone ||
      !form.email ||
      !form.class ||
      !form.city ||
      !form.message
    ) {
      setError("Please fill all fields");
      return;
    }

    if (!emailValid.test(form.email)) {
      setError("Enter valid email");
      return;
    }

    try {
      await API.post("/tutor-requests", form); // ✅ SEND TO BACKEND

      setSuccess("Request submitted successfully ✅");
      setError("");

      setForm({
        name: "",
        phone: "",
        email: "",
        class: "",
        city: "",
        message: "",
      });
    } catch (err) {
      console.log(err);
      setError("Something went wrong ❌");
    }
  };

  // ================= UI =================
  return (
    <div className={isPopup ? "find-tutor popup" : "find-tutor"}>
      <div className="container">
        <div className="form-box">

          {/* HEADER */}
          <div className="header-row">
            <h1>Find a Tutor 🔍</h1>

            <div className="right-side">
              <span className="or-text">OR</span>
              <a href="tel:03704807762" className="contact-line">
                Call: 03704807762
              </a>
            </div>

            {/* ✅ FIXED CLOSE BUTTON */}
            {isPopup && (
              <button className="close-btn" onClick={onClose}>
                ✖
              </button>
            )}
          </div>

          <p className="subtitle">
            Fill out the form and we’ll connect you with a tutor quickly.
          </p>

          <p className="note">(For Parents and Students Only)</p>

          {/* INPUTS */}
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={form.phone}
            onChange={handleChange}
          />

          <input
            type="text"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
          />

          <input
            type="text"
            name="class"
            placeholder="Class / Subject"
            value={form.class}
            onChange={handleChange}
          />

          <input
            type="text"
            name="city"
            placeholder="City / Area"
            value={form.city}
            onChange={handleChange}
          />

          <textarea
            name="message"
            placeholder="Write your requirement..."
            value={form.message}
            onChange={handleChange}
          />

          {/* MESSAGES */}
          {error && <p className="error">{error}</p>}
          {success && <p className="success">{success}</p>}

          {/* SUBMIT */}
          <button className="btn" onClick={handleSubmit}>
            Submit Request
          </button>

          {/* WHATSAPP */}
          <a
            href="https://wa.me/923704807762"
            target="_blank"
            rel="noreferrer"
            className="whatsapp-link"
          >
            💬 Contact on WhatsApp
          </a>

        </div>
      </div>
    </div>
  );
}

export default FindTutor;