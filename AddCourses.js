import { useState } from "react";
import API from "../../api";

function AddCourses() {
  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "",
    image: null,
  });

  // ✅ HANDLE INPUT
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // ✅ HANDLE FILE
  const handleFileChange = (e) => {
    setForm({
      ...form,
      image: e.target.files[0],
    });
  };

  // ✅ SUBMIT
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.title || !form.description || !form.category) {
      return alert("Please fill all required fields");
    }

    try {
      const formData = new FormData();
      formData.append("title", form.title);
      formData.append("description", form.description);
      formData.append("category", form.category);
      formData.append("image", form.image);

      await API.post("/courses", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      alert("Course added ✅");

      // ✅ RESET
      setForm({
        title: "",
        description: "",
        category: "",
        image: null,
      });

    } catch (err) {
      console.log("Error adding course:", err);
    }
  };

  return (
    <div style={{ padding: "30px" }}>
      <h2>Add Course 📚</h2>

      <form onSubmit={handleSubmit} style={{ maxWidth: "400px" }}>

        {/* ✅ IMAGE UPLOAD */}
        <input
          type="file"
          id="fileUpload"
          style={{ display: "none" }}
          onChange={handleFileChange}
        />

        <label htmlFor="fileUpload" style={{
          display: "inline-block",
          padding: "10px",
          background: "#6c5ce7",
          color: "white",
          borderRadius: "6px",
          cursor: "pointer",
          marginBottom: "10px"
        }}>
          Upload Course Image
        </label>

        {/* ✅ PREVIEW */}
        {form.image && (
          <img
            src={URL.createObjectURL(form.image)}
            alt="preview"
            style={{
              width: "100%",
              height: "150px",
              objectFit: "cover",
              marginBottom: "10px",
              borderRadius: "8px"
            }}
          />
        )}

        {/* ✅ TITLE */}
        <input
          name="title"
          placeholder="Course Title"
          value={form.title}
          onChange={handleChange}
          style={{ display: "block", marginBottom: "10px", padding: "8px", width: "100%" }}
        />

        {/* ✅ CATEGORY */}
        <select
          name="category"
          value={form.category}
          onChange={handleChange}
          style={{ display: "block", marginBottom: "10px", padding: "8px", width: "100%" }}
        >
          <option value="">Select Category</option>
          <option value="Academic">Academic</option>
          <option value="English">Spoken English</option>
          <option value="Arabic">Arabic</option>
          <option value="Islamic">Islamic</option>
          <option value="Skills">Online Skills</option>
          <option value="EntryTest">Entry Test</option>
        </select>

        {/* ✅ DESCRIPTION */}
        <textarea
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          style={{ display: "block", marginBottom: "10px", padding: "8px", width: "100%" }}
        />

        <button type="submit">Add Course</button>
      </form>
    </div>
  );
}

export default AddCourses;