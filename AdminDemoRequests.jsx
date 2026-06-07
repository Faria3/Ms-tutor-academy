import { useEffect, useState } from "react";
import API from "../../api";
import "./AdminDemoRequests.css"; 

function AdminDemoRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(""); 
  const [deleteId, setDeleteId] = useState(null);


  // ================= FETCH =================
  const fetchRequests = async () => {
    try {
      const res = await API.get("/demo-requests");

      // sort latest first
      const sorted = res.data.sort(
        (a, b) => new Date(b.created_at) - new Date(a.created_at)
      );

      setRequests(sorted);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);


 // ================= DELETE =================
// OPEN MODAL
const handleDelete = (id) => {
  setDeleteId(id);
};

// CONFIRM DELETE
const confirmDelete = async () => {
  try {
    await API.delete(`/demo-requests/${deleteId}`);
    setDeleteId(null);
    fetchRequests();
  } catch (err) {
    console.log(err);
  }
};

// CANCEL
const cancelDelete = () => {
  setDeleteId(null);
};
  // ================= STATUS =================
  const handleStatusChange = async (id, status) => {
    try {
      await API.put(`/demo-requests/${id}`, { status });
      fetchRequests();
    } catch (err) {
      console.log(err);
    }
  };

  // ================= FILTER =================
  const filteredRequests = requests.filter((req) => {
    const val = search.toLowerCase();

    return (
      req.name?.toLowerCase().includes(val) ||
      req.email?.toLowerCase().includes(val) ||
      req.phone?.toLowerCase().includes(val) ||
      req.course?.toLowerCase().includes(val) ||
      req.city?.toLowerCase().includes(val) ||
      req.status?.toLowerCase().includes(val) // ✅ added status search
    );
  });

  return (
    <div className="dr-container">
      <h1 className="dr-title">📩 Demo Requests</h1>

      {/* 🔍 SEARCH */}
      <input
        type="text"
        className="dr-search"
        placeholder="Search name, email, phone, status..."
        value={search}
        onChange={(e) => setSearch(e.target.value)} 
        
      />

      {/* ================= STATES ================= */}
      {loading && <p className="dr-loading">Loading...</p>}

      {!loading && filteredRequests.length === 0 && (
        <p className="dr-empty">No requests found ❌</p>
      )}

      {!loading && filteredRequests.length > 0 && (
        <table className="dr-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Contact</th>
              <th>Course</th>
              <th>City</th>
              <th>Message</th>
              <th>Status</th>
              <th>Date</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredRequests.map((req, index) => (
              <tr key={req.id}>
                <td>{index + 1}</td>

                <td>{req.name}</td>

                <td>
                  {req.email}
                  <br />
                  {req.phone}
                </td>

                <td>{req.course}</td>

                <td>{req.city}</td>

                <td className="dr-message">
                  {req.message ? req.message : "-"}
                </td>

                {/* ✅ STATUS */}
                <td>
                  <select
                    value={req.status || "pending"}
                    onChange={(e) =>
                      handleStatusChange(req.id, e.target.value)
                    }
                    className={`dr-status ${req.status}`}
                  >
                    <option value="pending">Pending</option>
                    <option value="contacted">Contacted</option>
                  </select>
                </td>

                <td>
                  {req.created_at
                    ? new Date(req.created_at).toLocaleString()
                    : "-"}
                </td>

                <td>
                 <button
                className="dr-delete"
                onClick={() => handleDelete(req.id)}
              >
                Delete
              </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )} 
    {deleteId && (
  <div className="modal-overlay">
    <div className="modal">
      <h2>⚠️ Confirm Delete</h2>
      <p>Are you sure you want to delete this request?</p>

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

export default AdminDemoRequests;