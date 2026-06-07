import { useEffect, useState } from "react";
import API from "../../api";
import "./CourseManagement.css";

function CourseManagement() {
  const [courses, setCourses] = useState([]);
  const [editingCourse, setEditingCourse] = useState(null); 
  const [deleteId, setDeleteId] = useState(null);

  // FETCH
  const fetchCourses = async () => {
    try {
      const res = await API.get("/courses");
      setCourses(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  // ✅ DELETE (CONFIRM FIRST)
 // OPEN CONFIRM UI
const handleDelete = (id) => {
  setDeleteId(id);
};

// CONFIRM DELETE
const confirmDelete = async () => {
  try {
    await API.delete(`/courses/${deleteId}`);
    setDeleteId(null);
    fetchCourses();
  } catch (err) {
    console.log(err);
  }
};

// CANCEL
const cancelDelete = () => {
  setDeleteId(null);
};

  // EDIT
  const handleEdit = (course) => {
    setEditingCourse({ ...course, newImage: null });
  };

  // UPDATE
  const handleUpdate = async () => {
    try {
      const formData = new FormData();
      formData.append("title", editingCourse.title);
      formData.append("description", editingCourse.description);
      formData.append("category", editingCourse.category);
      formData.append(
        "featured",
        editingCourse.featured ? "true" : "false"
      );

      if (editingCourse.newImage) {
        formData.append("image", editingCourse.newImage);
      }

      await API.put(`/courses/${editingCourse.id}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setEditingCourse(null);
      fetchCourses();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="cm-container">
      <h2 className="cm-title">Course Management 📚</h2>

      {courses.length === 0 ? (
        <p className="cm-empty">No courses found</p>
      ) : (
        courses.map((course) => (
          <div key={course.id} className="cm-card">

            {/* IMAGE */}
            {course.image && (
              <img
                src={`http://localhost:5000${course.image}`}
                alt={course.title}
                className="cm-image"
              />
            )}

            {/* INFO */}
            <div className="cm-info">
              <h3 className="cm-course-title">{course.title}</h3>
              <p className="cm-description">{course.description}</p>
              <p><b>Category:</b> {course.category || "Not set"}</p>

              <div className="cm-actions">
                <button
                  className="cm-btn cm-edit"
                  onClick={() => handleEdit(course)}
                >
                  Edit
                </button>

               <button
                className="cm-btn cm-delete"
                onClick={() => handleDelete(course.id)}
              >
                Delete
              </button>
              </div> 
              {deleteId === course.id && (
          <div className="cm-delete-box">
            <p>Are you sure you want to delete this course?</p>

            <div className="cm-delete-actions">
              <button className="cm-confirm" onClick={confirmDelete}>
                Yes, Delete
              </button>

              <button className="cm-cancel" onClick={cancelDelete}>
                Cancel
              </button>
            </div>
          </div>
        )}
            </div>

            {/* EDIT BOX */}
            {editingCourse && editingCourse.id === course.id && (
              <div className="cm-edit-box">
                <h3>Edit Course ✏️</h3>

                {/* IMAGE PREVIEW */}
                {editingCourse.newImage ? (
                  <img
                    src={URL.createObjectURL(editingCourse.newImage)}
                    alt="preview"
                    className="cm-image"
                  />
                ) : (
                  editingCourse.image && (
                    <img
                      src={`http://localhost:5000${editingCourse.image}`}
                      alt="current"
                      className="cm-image"
                    />
                  )
                )}

                {/* FILE */}
                <input
                  type="file"
                  onChange={(e) =>
                    setEditingCourse({
                      ...editingCourse,
                      newImage: e.target.files[0],
                    })
                  }
                />

                {/* TITLE */}
                <input
                  className="cm-input"
                  value={editingCourse.title}
                  onChange={(e) =>
                    setEditingCourse({
                      ...editingCourse,
                      title: e.target.value,
                    })
                  }
                  placeholder="Title"
                />

                {/* CATEGORY */}
                <select
                  className="cm-input"
                  value={editingCourse?.category || ""}
                  onChange={(e) =>
                    setEditingCourse({
                      ...editingCourse,
                      category: e.target.value,
                    })
                  }
                >
                  <option value="">Select Category</option>
                  <option value="Academic">Academic</option>
                  <option value="English">Spoken English</option>
                  <option value="Arabic">Arabic</option>
                  <option value="Islamic">Islamic</option>
                  <option value="Skills">Online Skills</option>
                  <option value="EntryTest">Entry Test</option>
                </select>

                {/* DESCRIPTION */}
                <textarea
                  className="cm-textarea"
                  value={editingCourse.description}
                  onChange={(e) =>
                    setEditingCourse({
                      ...editingCourse,
                      description: e.target.value,
                    })
                  }
                  placeholder="Description"
                />

                {/* FEATURED */}
                <label style={{ display: "block", marginTop: "10px" }}>
                  <input
                    type="checkbox"
                    checked={editingCourse?.featured || false}
                    onChange={(e) =>
                      setEditingCourse({
                        ...editingCourse,
                        featured: e.target.checked,
                      })
                    }
                  />
                  Show on Home Page
                </label>

                <div className="cm-actions">
                  <button className="cm-btn cm-update" onClick={handleUpdate}>
                    Update
                  </button>

                  <button
                    className="cm-btn cm-cancel"
                    onClick={() => setEditingCourse(null)}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        ))
      )}
    </div>
  );
}

export default CourseManagement;