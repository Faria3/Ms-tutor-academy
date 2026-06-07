import { useEffect, useState } from "react";
import API from "../../api";
import "./TeacherManagement.css";

function TeacherManagement() {
  const [teachers, setTeachers] = useState([]);
  const [filteredTeachers, setFilteredTeachers] = useState([]);

  const [editingTeacher, setEditingTeacher] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  const [newTeacher, setNewTeacher] = useState({
    name: "", 
    email:"",
    subject: "",
    description: "",
    featured: false,
    image: null,
  });

  // ================= FETCH =================
  const fetchTeachers = async () => {
    try {
      const res = await API.get("/teachers");
      setTeachers(res.data);
      setFilteredTeachers(res.data); // ✅ important
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchTeachers();
  }, []);

  // ================= SEARCH =================
  const handleSearch = (value) => {
    const keyword = value.toLowerCase();

    const filtered = teachers.filter((t) =>
      `${t.name} ${t.subject}`.toLowerCase().includes(keyword)
    );

    setFilteredTeachers(filtered);
  };

  // ================= DELETE =================
  const handleDelete = (id) => setDeleteId(id);

  const confirmDelete = async () => {
    try {
      await API.delete(`/teachers/${deleteId}`);
      setDeleteId(null);
      fetchTeachers();
    } catch (err) {
      console.log(err);
    }
  };

  const cancelDelete = () => setDeleteId(null);

  // ================= ADD =================
  const handleAddTeacher = async () => {
    try {
      const formData = new FormData();

      Object.entries(newTeacher).forEach(([key, value]) => {
        if (key === "image" && value) formData.append("image", value);
        else if (key === "featured")
          formData.append("featured", value ? "true" : "false");
        else formData.append(key, value);
      });

      await API.post("/teachers", formData);

      setNewTeacher({
        name: "", 
        email: "",   
        subject: "",
        description: "",
        featured: false,
        image: null,
      });

      fetchTeachers();
    } catch (err) {
      console.log(err);
    }
  };

  // ================= EDIT =================
  const handleEdit = (teacher) => {
    setEditingTeacher({ ...teacher, newImage: null });
  };

  // ================= UPDATE =================
  const handleUpdate = async () => {
    try {
      const formData = new FormData();

      formData.append("name", editingTeacher.name); 
      formData.append("email", editingTeacher.email || "");  
      formData.append("subject", editingTeacher.subject);
      formData.append("description", editingTeacher.description);
      formData.append(
        "featured",
        editingTeacher.featured ? "true" : "false"
      );

      if (editingTeacher.newImage) {
        formData.append("image", editingTeacher.newImage);
      }

      await API.put(`/teachers/${editingTeacher.id}`, formData);

      setEditingTeacher(null);
      fetchTeachers();
    } catch (err) {
      console.log(err);
    }
  };

  // ================= UI =================
  return (
    <div className="tm-container">

      {/* HEADER */}
      <div className="tm-toolbar">
        <h2 className="tm-title">Teacher Management 👩‍🏫</h2>

        <input
          className="tm-search"
          placeholder="Search teachers..."
          onChange={(e) => handleSearch(e.target.value)}
        />
      </div>

      {/* ADD */}
      <div className="tm-add-box">
        <h3>Add New Teacher ➕</h3>

        {newTeacher.image && (
          <img
            src={URL.createObjectURL(newTeacher.image)}
            className="tm-image"
            alt="preview"
          />
        )}

        <input
          type="file"
          onChange={(e) =>
            setNewTeacher({ ...newTeacher, image: e.target.files[0] })
          }
        />

        <input
          className="tm-input"
          placeholder="Name"
          value={newTeacher.name}
          onChange={(e) =>
            setNewTeacher({ ...newTeacher, name: e.target.value })
          }
        /> 
        <input
          className="tm-input"
          type="email"
          placeholder="Teacher Email (Private 🔒)"
          value={newTeacher.email}
          onChange={(e) => setNewTeacher({ ...newTeacher, email: e.target.value })}
        />
        <small style={{ color: "#888", marginBottom: "8px", display: "block" }}>
          🔒 Only admin sees this — not shown to students
        </small>

        <input
          className="tm-input"
          placeholder="Subject"
          value={newTeacher.subject}
          onChange={(e) =>
            setNewTeacher({ ...newTeacher, subject: e.target.value })
          }
        />

        <textarea
          className="tm-textarea"
          placeholder="Description"
          value={newTeacher.description}
          onChange={(e) =>
            setNewTeacher({ ...newTeacher, description: e.target.value })
          }
        />

        <label className="tm-featured">
          <input
            type="checkbox"
            checked={newTeacher.featured}
            onChange={(e) =>
              setNewTeacher({
                ...newTeacher,
                featured: e.target.checked,
              })
            }
          />
          Show in Home (Top 4)
        </label>

        <button className="tm-btn tm-update" onClick={handleAddTeacher}>
          Add Teacher
        </button>
      </div>

      {/* LIST */}
      {filteredTeachers.length === 0 ? (
        <p className="tm-empty">No teachers found</p>
      ) : (
        filteredTeachers.map((t) => (
          <div key={t.id} className="tm-card">

            {t.image && (
              <img
                src={`http://localhost:5000${t.image}`}
                className="tm-image"
                alt={t.name}
              />
            )}

            <div className="tm-info">
              <h3 className="tm-name">{t.name}</h3>
              <p>{t.subject}</p> 
              <p style={{ color: "#94a3b8", fontSize: "13px" }}>
     n            🔒 {t.email || "No email set"}
              </p>
              <p>{t.description}</p>

              <p>
                <b>Featured:</b> {t.featured ? "Yes ✅" : "No ❌"}
              </p>

              {/* ACTIONS */}
              <div className="tm-actions">
                <button
                  className="tm-btn tm-edit"
                  onClick={() => handleEdit(t)}
                >
                  Edit
                </button>

                <button
                  className="tm-btn tm-delete"
                  onClick={() => handleDelete(t.id)}
                >
                  Delete
                </button>
              </div>

              {/* DELETE CONFIRM */}
              {deleteId === t.id && (
                <div className="tm-delete-box">
                  <p>Are you sure you want to delete this teacher?</p>

                  <div className="tm-delete-actions">
                    <button
                      className="tm-confirm-btn"
                      onClick={confirmDelete}
                    >
                      Yes, Delete
                    </button>

                    <button
                      className="tm-cancel-btn"
                      onClick={cancelDelete}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}

              {/* EDIT */}
              {editingTeacher?.id === t.id && (
                <div className="tm-edit-box">
                  <h4>Edit Teacher</h4>

                  {editingTeacher.newImage ? (
                    <img
                      src={URL.createObjectURL(editingTeacher.newImage)}
                      className="tm-image"
                      alt="preview"
                    />
                  ) : (
                    editingTeacher.image && (
                      <img
                        src={`http://localhost:5000${editingTeacher.image}`}
                        className="tm-image"
                        alt="existing"
                      />
                    )
                  )}

                  <input
                    type="file"
                    onChange={(e) =>
                      setEditingTeacher({
                        ...editingTeacher,
                        newImage: e.target.files[0],
                      })
                    }
                  />

                  <input
                    className="tm-input"
                    value={editingTeacher.name}
                    onChange={(e) =>
                      setEditingTeacher({
                        ...editingTeacher,
                        name: e.target.value,
                      })
                    }
                  />
                    <input
                      className="tm-input"
                      type="email"
                      placeholder="Teacher Email (Private 🔒)"
                      value={editingTeacher.email || ""}
                      onChange={(e) => setEditingTeacher({ ...editingTeacher, email: e.target.value })}
                    />
                    <small style={{ color: "#888", marginBottom: "8px", display: "block" }}>
                      🔒 Only admin sees this — not shown to students
                    </small>
                  <input
                    className="tm-input"
                    value={editingTeacher.subject}
                    onChange={(e) =>
                      setEditingTeacher({
                        ...editingTeacher,
                        subject: e.target.value,
                      })
                    }
                  />

                  <textarea
                    className="tm-textarea"
                    value={editingTeacher.description}
                    onChange={(e) =>
                      setEditingTeacher({
                        ...editingTeacher,
                        description: e.target.value,
                      })
                    }
                  />

                  <label className="tm-featured">
                    <input
                      type="checkbox"
                      checked={editingTeacher.featured || false}
                      onChange={(e) =>
                        setEditingTeacher({
                          ...editingTeacher,
                          featured: e.target.checked,
                        })
                      }
                    />
                    Show in Home (Top 4)
                  </label>

                  <div className="tm-actions">
                    <button
                      className="tm-btn tm-update"
                      onClick={handleUpdate}
                    >
                      Update
                    </button>

                    <button
                      className="tm-btn tm-edit"
                      onClick={() => setEditingTeacher(null)}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default TeacherManagement;