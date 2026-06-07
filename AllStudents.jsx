import { useEffect, useState } from "react";
import API from "../../api";
import "./AllStudents.css";

function AllStudents() {
  const [students, setStudents] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({});
  const [deleteId, setDeleteId] = useState(null); // ✅ modal control
    const [showAddForm, setShowAddForm] = useState(false);
    const [newStudent, setNewStudent] = useState({
        name: "",
        email: "",
        phone: "",
        city: "",
        classLevel: "",
        subjects: "",
        }); 

        const handleAddStudent = async () => {
  try {
    await API.post("/students", newStudent);

    setNewStudent({
      name: "",
      email: "",
      phone: "",
      city: "",
      classLevel: "",
      subjects: "",
      teacherName: "",
      message: ""
    });

    setShowAddForm(false);
    fetchStudents();
  } catch (err) {
    console.log(err);
  }
};
  // FETCH
  const fetchStudents = async () => {
    try {
      const res = await API.get("/students");
      setStudents(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // ================= DELETE =================

  // OPEN MODAL
  const handleDelete = (id) => {
    setDeleteId(id);
  };

  // CONFIRM DELETE
  const confirmDelete = async () => {
    try {
      await API.delete(`/students/${deleteId}`);
      setDeleteId(null);
      fetchStudents();
    } catch (err) {
      console.log(err);
    }
  };

  // CANCEL
  const cancelDelete = () => {
    setDeleteId(null);
  };

  // ================= EDIT =================

  const handleEdit = (student) => {
    setEditingId(student.id);
    setEditData({
      ...student,
      subjects: student.subjects || "",
      teacherName: student.teacherName || "",
      message: student.message || ""
    });
  };

  const handleUpdate = async () => {
    try {
      await API.put(`/students/${editingId}`, editData);
      setEditingId(null);
      fetchStudents();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="students-container">
      <h1 className="students-title">All Students 👨‍🎓</h1>
        <button
        className="btn-add"
        onClick={() => setShowAddForm(!showAddForm)}
        >
        ➕ Add Student Manually
        </button> 
        {showAddForm && (
  <div className="add-form">
    <h3>Add Student</h3>

    <input
      placeholder="Name"
      value={newStudent.name}
      onChange={(e) =>
        setNewStudent({ ...newStudent, name: e.target.value })
      }
    />

    <input
      placeholder="Email"
      value={newStudent.email}
      onChange={(e) =>
        setNewStudent({ ...newStudent, email: e.target.value })
      }
    />

    <input
      placeholder="Phone"
      value={newStudent.phone}
      onChange={(e) =>
        setNewStudent({ ...newStudent, phone: e.target.value })
      }
    />

    <input
      placeholder="City"
      value={newStudent.city}
      onChange={(e) =>
        setNewStudent({ ...newStudent, city: e.target.value })
      }
    />

    <input
      placeholder="Class"
      value={newStudent.classLevel}
      onChange={(e) =>
        setNewStudent({ ...newStudent, classLevel: e.target.value })
      }
    />

    <input
      placeholder="Subject"
      value={newStudent.subjects}
      onChange={(e) =>
        setNewStudent({ ...newStudent, subjects: e.target.value })
      }
    />

    <div className="add-actions">
      <button className="btn-save" onClick={handleAddStudent}>
        Save
      </button>
      <button
        className="btn-cancel"
        onClick={() => setShowAddForm(false)}
      >
        Cancel
      </button>
    </div>
  </div>
)}
      <table className="students-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>City</th>
            <th>Class</th>
            <th>Subject</th>
            <th>Teacher</th>
            <th>Message</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {students.map((s, index) => (
            <tr key={s.id}>
              <td>{index + 1}</td>

              {editingId === s.id ? (
                <>
                  <td>
                    <input
                      value={editData.name || ""}
                      onChange={(e) =>
                        setEditData({ ...editData, name: e.target.value })
                      }
                    />
                  </td>

                  <td>
                    <input
                      value={editData.email || ""}
                      onChange={(e) =>
                        setEditData({ ...editData, email: e.target.value })
                      }
                    />
                  </td>

                  <td>
                    <input
                      value={editData.phone || ""}
                      onChange={(e) =>
                        setEditData({ ...editData, phone: e.target.value })
                      }
                    />
                  </td>

                  <td>
                    <input
                      value={editData.city || ""}
                      onChange={(e) =>
                        setEditData({ ...editData, city: e.target.value })
                      }
                    />
                  </td>

                  <td>
                    <input
                      value={editData.classLevel || ""}
                      onChange={(e) =>
                        setEditData({
                          ...editData,
                          classLevel: e.target.value
                        })
                      }
                    />
                  </td>

                  <td>
                    <input
                      value={editData.subjects || ""}
                      placeholder="Enter subject"
                      onChange={(e) =>
                        setEditData({
                          ...editData,
                          subjects: e.target.value
                        })
                      }
                    />
                  </td>

                  <td>
                    <input
                      value={editData.teacherName || ""}
                      placeholder="Teacher name"
                      onChange={(e) =>
                        setEditData({
                          ...editData,
                          teacherName: e.target.value
                        })
                      }
                    />
                  </td>

                  <td>
                    <textarea
                      value={editData.message || ""}
                      placeholder="Notes"
                      onChange={(e) =>
                        setEditData({
                          ...editData,
                          message: e.target.value
                        })
                      }
                    />
                  </td>

                  <td>
                    <button className="btn-save" onClick={handleUpdate}>
                      Save
                    </button>
                  </td>
                </>
              ) : (
                <>
                  <td>{s.name}</td>
                  <td>{s.email}</td>
                  <td>{s.phone}</td>
                  <td>{s.city}</td>
                  <td>{s.classLevel}</td>
                  <td>{s.subjects || "-"}</td>
                  <td>{s.teacherName || "-"}</td>
                  <td>{s.message || "-"}</td>

                  <td>
                    <button
                      className="btn-edit"
                      onClick={() => handleEdit(s)}
                    >
                      Edit
                    </button>

                    <button
                      className="btn-delete"
                      onClick={() => handleDelete(s.id)}
                    >
                      Delete
                    </button>
                  </td>
                </>
              )}
            </tr>
          ))}
        </tbody>
      </table>

      {/* ✅ MODAL HERE */}
      {deleteId && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>⚠️ Confirm Delete</h2>
            <p>Are you sure you want to delete this student?</p>

            <div className="modal-actions">
              <button className="btn-cancel" onClick={cancelDelete}>
                Cancel
              </button>
              <button className="btn-delete" onClick={confirmDelete}>
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AllStudents;