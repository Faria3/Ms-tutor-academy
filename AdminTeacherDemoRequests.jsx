import { useEffect, useState } from "react";
import API from "../../api";

function AdminTeacherDemoRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading]   = useState(true);

  const fetchRequests = async () => {
    try {
      const res = await API.get("/teacher-demo-requests");
      setRequests(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchRequests(); }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this request?")) return;
    try {
      await API.delete(`/teacher-demo-requests/${id}`);
      fetchRequests();
    } catch (err) {
      console.error(err);
    }
  };

  const handleStatus = async (id, status) => {
    try {
      await API.put(`/teacher-demo-requests/${id}`, { status });
      fetchRequests();
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <p style={{ padding: "30px" }}>Loading...</p>;

  return (
    <div style={{ padding: "30px" }}>
      <h2 style={{ marginBottom: "20px", fontSize: "22px", fontWeight: "700" }}>
        📩 Teacher Demo Requests
      </h2>

      {requests.length === 0 ? (
        <p style={{ color: "#888" }}>No teacher demo requests yet.</p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {requests.map((r) => (
            <div key={r.id} style={{
              background: "#fff",
              border: "1px solid #e2e8f0",
              borderRadius: "10px",
              padding: "20px",
              boxShadow: "0 1px 4px rgba(0,0,0,0.06)"
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "10px" }}>

                {/* LEFT INFO */}
                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <p><b>👤 Student:</b> {r.student_name}</p>
                  <p><b>📧 Email:</b> {r.student_email}</p>
                  <p><b>📞 Phone:</b> {r.student_phone}</p>
                  <p><b>🏙️ City:</b> {r.student_city || "—"}</p>
                  <p><b>💬 Message:</b> {r.student_message || "—"}</p>
                  <p style={{ marginTop: "8px", borderTop: "1px solid #eee", paddingTop: "8px" }}>
                    <b>👩‍🏫 Teacher:</b> {r.teacher_name}
                  </p>
                  <p style={{ color: "#64748b", fontSize: "13px" }}>
                    🕒 {new Date(r.created_at).toLocaleString()}
                  </p>
                </div>

                {/* RIGHT ACTIONS */}
                <div style={{ display: "flex", flexDirection: "column", gap: "8px", alignItems: "flex-end" }}>
                  <span style={{
                    padding: "4px 12px",
                    borderRadius: "20px",
                    fontSize: "13px",
                    fontWeight: "600",
                    background: r.status === "contacted" ? "#dcfce7" : "#fef9c3",
                    color:      r.status === "contacted" ? "#16a34a" : "#854d0e"
                  }}>
                    {r.status === "contacted" ? "✅ Contacted" : "🕐 Pending"}
                  </span>

                  {r.status === "pending" && (
                    <button onClick={() => handleStatus(r.id, "contacted")} style={{
                      padding: "6px 14px", background: "#22c55e", color: "white",
                      border: "none", borderRadius: "6px", cursor: "pointer", fontSize: "13px"
                    }}>
                      Mark Contacted
                    </button>
                  )}

                  <button onClick={() => handleDelete(r.id)} style={{
                    padding: "6px 14px", background: "#ef4444", color: "white",
                    border: "none", borderRadius: "6px", cursor: "pointer", fontSize: "13px"
                  }}>
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default AdminTeacherDemoRequests;