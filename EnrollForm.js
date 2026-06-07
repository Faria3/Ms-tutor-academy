import "./EnrollForm.css";

function EnrollForm({ course, onClose, form, setForm, error, handleSubmit }) {
  if (!course) return null;

  return (
    <div className="form-overlay" onClick={onClose}>
      <div
        className="form-panel"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="close" onClick={onClose}>✕</button>

        <h2>Enroll in {course}</h2>

        <input
          type="text"
          placeholder="Your Name"
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
        />

        <input
          type="email"
          placeholder="Email"
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />

        <input
          type="text"
          placeholder="Phone"
          onChange={(e) =>
            setForm({ ...form, phone: e.target.value })
          }
        />

        {error && <p className="error">{error}</p>}

        <button className="btn" onClick={handleSubmit}>
          Submit
        </button>
      </div>
    </div>
  );
}

export default EnrollForm;