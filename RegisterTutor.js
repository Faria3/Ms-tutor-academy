
//cla

import { useState, useEffect } from "react";
import axios from "axios";
import "./RegisterTutor.css";

function RegisterTutor() {
  const [step, setStep] = useState(1);

  const [form, setForm] = useState({
    name: "", phone: "", altPhone: "", cnic: "", cnicIssue: "",
    city: "", area: "", address: "", dob: "", email: "",
    gender: "", religion: "", registrationDate: "",
    qualification: "", bio: "", prefArea: "", prefClass: "",
    preferredTime: "", experience: "", maslak: "", zoom: "", laptop: "",
    bankDetails: "", agree: false
  });

  const [files, setFiles] = useState({ documents: null, photo: null, cnicImage: null });
  const [fieldErrors, setFieldErrors] = useState({});
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const savedForm = localStorage.getItem("tutorForm");
    const savedStep = localStorage.getItem("tutorStep");
    if (savedForm) setForm(JSON.parse(savedForm));
    if (savedStep) setStep(Number(savedStep));
  }, []);

  useEffect(() => {
    localStorage.setItem("tutorForm", JSON.stringify(form));
    localStorage.setItem("tutorStep", step);
  }, [form, step]);

  const scrollToError = (field) => {
    const el = document.getElementsByName(field)[0];
    if (el) { el.scrollIntoView({ behavior: "smooth", block: "center" }); el.focus(); }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    let val = type === "checkbox" ? checked : value;

    if (name === "name" || name === "city") val = val.replace(/[^A-Za-z\s]/g, "").slice(0, 50);
    if (name === "area") val = val.replace(/[^A-Za-z0-9\s]/g, "").slice(0, 50);
    if (name === "address") val = val.replace(/[^A-Za-z0-9\s,.-]/g, "").slice(0, 100);
    if (name === "religion") val = val.slice(0, 30);
    if (name === "qualification" || name === "prefArea" || name === "prefClass") val = val.slice(0, 50);
    if (name === "experience") val = val.slice(0, 100);
    if (name === "maslak") val = val.slice(0, 90);
    if (name === "phone" || name === "altPhone") {
      val = val.replace(/[^0-9+]/g, "").replace(/\+(?=.)/g, "+").slice(0, 15);
    }
    if (name === "cnic") val = val.replace(/\D/g, "").slice(0, 30);
    if (name === "bio") {
      const words = val.trim().split(/\s+/);
      if (words.length > 500 || val.length > 2000) return;
    }

    setForm((prev) => ({ ...prev, [name]: val }));
    setFieldErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleFile = (e) => {
    setFiles((prev) => ({ ...prev, [e.target.name]: e.target.files[0] }));
  };

  const next = () => {
    let required = [];
    let errors = {};

    if (step === 1) {
      required = ["name","phone","altPhone","cnic","cnicIssue","city","area","address","dob","email","gender","religion","registrationDate"];
      if (form.email) {
        const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailValid.test(form.email)) errors.email = "Invalid email";
      }
    }
    if (step === 2) {
      required = ["qualification","bio","prefArea","prefClass","preferredTime","experience","maslak","zoom","laptop"];
    }
    required.forEach((f) => { if (!form[f]) errors[f] = "Required"; });
    if (step === 3) {
      if (!files.documents || !files.photo || !files.cnicImage) errors.files = "All files required";
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      scrollToError(Object.keys(errors)[0]);
      return;
    }
    setFieldErrors({});
    setStep((prev) => prev + 1);
  };

  const back = () => setStep((prev) => prev - 1);

  const handleSubmit = async () => {
    let errors = {};
    Object.keys(form).forEach((key) => { if (key !== "agree" && !form[key]) errors[key] = "Required"; });
    if (!files.documents || !files.photo || !files.cnicImage) errors.files = "Upload all files";
    if (!form.agree) errors.agree = "You must agree";
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      scrollToError(Object.keys(errors)[0]);
      return;
    }
    try {
      const data = new FormData();
      Object.keys(form).forEach((k) => data.append(k, form[k]));
      Object.keys(files).forEach((k) => data.append(k, files[k]));
      await axios.post("http://localhost:5000/api/register-teacher", data);
      localStorage.removeItem("tutorForm");
      localStorage.removeItem("tutorStep");
      setSuccess("Application submitted successfully!");
    } catch {
      setFieldErrors({ submit: "Submission failed. Please try again." });
    }
  };

  const stepLabels = ["Basic Info", "Qualifications", "Documents", "Final Step"];

  return (
    <div className="rt-wrap">
      <div className="rt-container">

        {/* ── HEADER ── */}
        <div className="rt-header">
          <div className="rt-logo">TA</div>
          <h1 className="rt-title">Register as a Tutor</h1>
          <p className="rt-sub">Join Pakistan's growing tutoring platform</p>
        </div>

        {/* ── STEPPER ── */}
        <div className="rt-stepper">
          {stepLabels.map((label, i) => (
            <div key={i} className={`rt-step ${step > i + 1 ? "done" : ""} ${step === i + 1 ? "active" : ""}`}>
              <div className="rt-step-circle">
                {step > i + 1 ? "✓" : i + 1}
              </div>
              <span className="rt-step-label">{label}</span>
              {i < stepLabels.length - 1 && <div className={`rt-step-line ${step > i + 1 ? "done" : ""}`} />}
            </div>
          ))}
        </div>

        {/* ── CARD ── */}
        <div className="rt-card">
          <div className="rt-card-title">
            {step === 1 && "Basic Information"}
            {step === 2 && "Qualification & Preferences"}
            {step === 3 && "Document Attachments"}
            {step === 4 && "Final Details"}
          </div>

          {/* ── STEP 1 ── */}
          {step === 1 && (
            <>
              <div className="rt-grid">
                <Field label="Full Name"         name="name"             value={form.name}             placeholder="Enter your full name"         error={fieldErrors.name}             onChange={handleChange} />
                <Field label="Phone Number"      name="phone"            value={form.phone}            placeholder="03XXXXXXXXX"                  error={fieldErrors.phone}            onChange={handleChange} />
                <Field label="Alternate Phone"   name="altPhone"         value={form.altPhone}         placeholder="Secondary number"             error={fieldErrors.altPhone}         onChange={handleChange} />
                <Field label="CNIC Number"       name="cnic"             value={form.cnic}             placeholder="XXXXX-XXXXXXX-X"             error={fieldErrors.cnic}             onChange={handleChange} />
                <Field label="City"              name="city"             value={form.city}             placeholder="Enter your city"              error={fieldErrors.city}             onChange={handleChange} />
                <Field label="Area / Location"   name="area"             value={form.area}             placeholder="e.g. DHA, Model Town"        error={fieldErrors.area}             onChange={handleChange} />
                <Field label="Full Address"      name="address"          value={form.address}          placeholder="House no, street, area"       error={fieldErrors.address}          onChange={handleChange} />
                <Field label="Email Address"     name="email"            value={form.email}            placeholder="example@gmail.com"            error={fieldErrors.email}            onChange={handleChange} />
                <Field label="Religion"          name="religion"         value={form.religion}         placeholder="Enter your religion"          error={fieldErrors.religion}         onChange={handleChange} />
                <Field label="CNIC Issue Date"   name="cnicIssue"        value={form.cnicIssue}        placeholder="Select date"                  error={fieldErrors.cnicIssue}        onChange={handleChange}
                  max={new Date().toISOString().split("T")[0]}
                  onFocus={(e) => (e.target.type = "date")}
                  onBlur={(e) => !e.target.value && (e.target.type = "text")}
                />
                <Field label="Date of Birth"     name="dob"              value={form.dob}              placeholder="Select date"                  error={fieldErrors.dob}              onChange={handleChange}
                  max={new Date().toISOString().split("T")[0]}
                  onFocus={(e) => (e.target.type = "date")}
                  onBlur={(e) => !e.target.value && (e.target.type = "text")}
                />
                <Field label="Registration Date" name="registrationDate" value={form.registrationDate} placeholder="Select date"                  error={fieldErrors.registrationDate} onChange={handleChange}
                  max={new Date().toISOString().split("T")[0]}
                  onFocus={(e) => (e.target.type = "date")}
                  onBlur={(e) => !e.target.value && (e.target.type = "text")}
                />
              </div>

              <div className="rt-field">
                <label className="rt-label">Gender</label>
                <div className="rt-radio-group">
                  {["Male", "Female"].map((g) => (
                    <label key={g} className={`rt-radio-btn ${form.gender === g ? "selected" : ""}`}>
                      <input type="radio" name="gender" value={g} checked={form.gender === g} onChange={handleChange} />
                      {g}
                    </label>
                  ))}
                </div>
                {fieldErrors.gender && <p className="rt-error">{fieldErrors.gender}</p>}
              </div>

              <div className="rt-actions">
                <button className="rt-btn primary" onClick={next}>Continue</button>
              </div>
            </>
          )}

          {/* ── STEP 2 ── */}
          {step === 2 && (
            <>
              <div className="rt-grid">
                <Field label="Qualification"       name="qualification"  value={form.qualification}  placeholder="e.g. BS Computer Science"         error={fieldErrors.qualification}  onChange={handleChange} />
                <Field label="Preferred Area"      name="prefArea"       value={form.prefArea}       placeholder="Where you want to teach"          error={fieldErrors.prefArea}       onChange={handleChange} />
                <Field label="Preferred Class"     name="prefClass"      value={form.prefClass}      placeholder="e.g. Grade 5–10"                  error={fieldErrors.prefClass}      onChange={handleChange} />
                <Field label="Preferred Time"      name="preferredTime"  value={form.preferredTime}  placeholder="Morning / Evening"                error={fieldErrors.preferredTime}  onChange={handleChange} />
                <Field label="Teaching Experience" name="experience"     value={form.experience}     placeholder="e.g. 2 years"                     error={fieldErrors.experience}     onChange={handleChange} />
                <Field label="Maslak / Sect"       name="maslak"         value={form.maslak}         placeholder="Optional"                         error={fieldErrors.maslak}         onChange={handleChange} />
                <Field label="Online / Zoom Setup" name="zoom"           value={form.zoom}           placeholder="Do you teach online? (Yes/No)"    error={fieldErrors.zoom}           onChange={handleChange} />

                <div className="rt-field">
                  <label className="rt-label">Do you have a Laptop?</label>
                  <div className="rt-radio-group">
                    {["Yes", "No"].map((v) => (
                      <label key={v} className={`rt-radio-btn ${form.laptop === v ? "selected" : ""}`}>
                        <input type="radio" name="laptop" value={v} checked={form.laptop === v} onChange={handleChange} />
                        {v}
                      </label>
                    ))}
                  </div>
                  {fieldErrors.laptop && <p className="rt-error">{fieldErrors.laptop}</p>}
                </div>

                <div className="rt-field full-width">
                  <label className="rt-label">Short Bio of 500 words</label>
                  <textarea
                    name="bio"
                    value={form.bio}
                    placeholder="Write a short introduction about yourself..."
                    onChange={handleChange}
                    className="rt-textarea"
                  />
                  {fieldErrors.bio && <p className="rt-error">{fieldErrors.bio}</p>}
                </div>
              </div>

              <div className="rt-actions">
                <button className="rt-btn outline" onClick={back}>Back</button>
                <button className="rt-btn primary" onClick={next}>Continue</button>
              </div>
            </>
          )}

          {/* ── STEP 3 ── */}
          {step === 3 && (
            <>
              {fieldErrors.files && <div className="rt-alert">{fieldErrors.files}</div>}
              <div className="rt-upload-grid">
                {[
                  { label: "Upload Documents (cv,qualifications)", name: "documents", icon: "📄" },
                  { label: "Profile Photo",    name: "photo",     icon: "🖼️" },
                  { label: "CNIC Image",       name: "cnicImage", icon: "🪪" },
                ].map((f) => (
                  <div key={f.name} className={`rt-upload-box ${files[f.name] ? "uploaded" : ""}`}>
                    <div className="rt-upload-icon">{f.icon}</div>
                    <p className="rt-upload-label">{f.label}</p>
                    {files[f.name]
                      ? <p className="rt-upload-name">✓ {files[f.name].name}</p>
                      : <p className="rt-upload-hint">Click to upload</p>
                    }
                    <input type="file" name={f.name} onChange={handleFile} className="rt-file-input" />
                  </div>
                ))}
              </div>

              <div className="rt-actions">
                <button className="rt-btn outline" onClick={back}>Back</button>
                <button className="rt-btn primary" onClick={next}>Continue</button>
              </div>
            </>
          )}

          {/* ── STEP 4 ── */}
          {step === 4 && (
            <>
              <div className="rt-field">
                <label className="rt-label">Bank / Payment Details</label>
                <textarea
                  name="bankDetails"
                  value={form.bankDetails}
                  placeholder="Bank name, account title, account number, or Easypaisa/JazzCash details"
                  onChange={handleChange}
                  className="rt-textarea"
                />
              </div>

              <label className={`rt-terms ${fieldErrors.agree ? "has-error" : ""}`}>
                <input type="checkbox" name="agree" checked={form.agree} onChange={handleChange} />
                <span>
                  I confirm that I am 18+ years old, have teaching experience, and agree to the
                  platform's terms & conditions.
                </span>
              </label>
              {fieldErrors.agree && <p className="rt-error">{fieldErrors.agree}</p>}

              {fieldErrors.submit && <div className="rt-alert">{fieldErrors.submit}</div>}
              {success && <div className="rt-success">{success}</div>}

              <div className="rt-actions">
                <button className="rt-btn outline" onClick={back}>Back</button>
                <button className="rt-btn primary" onClick={handleSubmit}>Submit Application</button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

/* ── REUSABLE FIELD COMPONENT ── */
function Field({ label, name, value, placeholder, error, onChange, ...rest }) {
  return (
    <div className="rt-field">
      <label className="rt-label">{label}</label>
      <input
        name={name}
        value={value}
        placeholder={placeholder}
        onChange={onChange}
        className={error ? "rt-input error" : "rt-input"}
        {...rest}
      />
      {error && <p className="rt-error">{error}</p>}
    </div>
  );
}

export default RegisterTutor;