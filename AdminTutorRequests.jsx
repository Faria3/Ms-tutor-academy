import { useEffect, useState } from "react";
import API from "../../api";
import "./AdminTutorRequests.css";

function AdminTutorRequests() {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const [deleteId, setDeleteId] = useState(null);

  // FETCH
  const fetchData = async () => {
    try {
      const res = await API.get("/tutor-requests");
      setData(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // DELETE LOGIC
  const handleDelete = (id) => {
    setDeleteId(id);
  };

  const confirmDelete = async () => {
    try {
      await API.delete(`/tutor-requests/${deleteId}`);
      setDeleteId(null);
      fetchData();
    } catch (err) {
      console.log(err);
    }
  };

  const cancelDelete = () => {
    setDeleteId(null);
  };

  // FILTER
  const filteredData = data.filter((item) => {
    const value = search.toLowerCase();
    return (
      item.name?.toLowerCase().includes(value) ||
      item.email?.toLowerCase().includes(value) ||
      item.phone?.toLowerCase().includes(value) ||
      item.class?.toLowerCase().includes(value) ||
      item.city?.toLowerCase().includes(value) ||
      item.status?.toLowerCase().includes(value)
    );
  });

  // STATUS
  const handleStatus = async (id, currentStatus) => {
    const newStatus =
      currentStatus === "pending" ? "contacted" : "pending";

    try {
      await API.put(`/tutor-requests/${id}/status`, {
        status: newStatus,
      });
      fetchData();
    } catch (err) {
      console.log(err);
    }
  };

  // ADD TO STUDENTS
  const handleAddToStudents = async (id) => {
    try {
      await API.post(`/tutor-requests/${id}/add-to-students`);
      fetchData();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="tutor-container">
      <h1 className="tutor-title">Student Tutor Requests 📚</h1>

      {/* SEARCH */}
      <input
        type="text"
        placeholder="Search name, email, phone, class, city..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="tutor-search"
      />

      {filteredData.length === 0 ? (
        <p className="tutor-empty">No requests found ❌</p>
      ) : (
        <table className="tutor-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Phone</th>
              <th>Email</th>
              <th>Class</th>
              <th>City</th>
              <th>Message</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredData.map((item, index) => (
              <>
                <tr key={item.id}>
                  <td>{index + 1}</td>
                  <td>{item.name}</td>
                  <td>{item.phone}</td>
                  <td>{item.email}</td>
                  <td>{item.class}</td>
                  <td>{item.city}</td>
                  <td>{item.message}</td>

                  {/* STATUS */}
                  <td>
                    <span
                      className={
                        item.status === "pending"
                          ? "status-pending"
                          : item.status === "contacted"
                          ? "status-contacted"
                          : "status-added"
                      }
                    >
                      {item.status}
                    </span>
                  </td>

                  <td>
                    <button
                      className="tutor-btn tutor-delete"
                      onClick={() => handleDelete(item.id)}
                    >
                      Delete
                    </button>

                    <button
                      className="tutor-btn tutor-add"
                      onClick={() => handleAddToStudents(item.id)}
                      disabled={item.status === "added"}
                    >
                      {item.status === "added" ? "Added ✅" : "Add"}
                    </button>

                    <button
                      className="tutor-btn tutor-status"
                      onClick={() =>
                        handleStatus(item.id, item.status)
                      }
                    >
                      {item.status === "pending"
                        ? "Mark Contacted"
                        : "Mark Pending"}
                    </button>
                  </td>
                </tr>

                {/* ✅ DELETE CONFIRM UI (FIXED POSITION) */}
                {deleteId === item.id && (
                  <tr>
                    <td colSpan="9">
                      <div className="tr-delete-box">
                        <p>Are you sure you want to delete this request?</p>

                        <div className="tr-delete-actions">
                          <button
                            onClick={confirmDelete}
                            className="tr-confirm-btn"
                          >
                            Yes, Delete
                          </button>

                          <button
                            onClick={cancelDelete}
                            className="tr-cancel-btn"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default AdminTutorRequests;