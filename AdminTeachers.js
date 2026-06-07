import { useEffect, useState } from "react";
import API from "../../api";
import "./AdminTeachers.css";

function AdminTeachers() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading]           = useState(true);
  const [search, setSearch]             = useState("");
  const [activeTab, setActiveTab]       = useState("all");
  const [selectedTeacher, setSelectedTeacher] = useState(null);
  const [actionType, setActionType]     = useState(null);
  const [actionId, setActionId]         = useState(null);

  const fetchApplications = async () => {
    try {
      setLoading(true);
      const res = await API.get("/tutor-applications");
      setApplications(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.log("Fetch error:", err);
      setApplications([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchApplications(); }, []);

  const handleConfirmAction = async () => {
    try {
      if (actionType === "approve") await API.put(`/approve-teacher/${actionId}`);
      if (actionType === "reject")  await API.put(`/reject-teacher/${actionId}`);
      if (actionType === "delete")  await API.delete(`/delete-teacher/${actionId}`);
      setActionId(null);
      setActionType(null);
      fetchApplications();
    } catch (err) {
      console.log("Action error:", err);
    }
  };

  const getInitials = (name = "") =>
    name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);

  const statusStyle = (status) => {
    if (status === "approved") return { bg: "#EAF3DE", color: "#27500A", label: "Approved" };
    if (status === "rejected") return { bg: "#FCEBEB", color: "#A32D2D", label: "Rejected" };
    return { bg: "#FAEEDA", color: "#633806", label: "Pending" };
  };

  const counts = {
    all:      applications.length,
    pending:  applications.filter((t) => t.status === "pending" || !t.status).length,
    approved: applications.filter((t) => t.status === "approved").length,
    rejected: applications.filter((t) => t.status === "rejected").length,
  };

  const filtered = applications
    .filter((t) => {
      if (activeTab === "pending")  return t.status === "pending" || !t.status;
      if (activeTab === "approved") return t.status === "approved";
      if (activeTab === "rejected") return t.status === "rejected";
      return true;
    })
    .filter((t) => {
      const q = search.toLowerCase();
      return [t.name, t.city, t.phone, t.email, t.subject, t.area]
        .join(" ").toLowerCase().includes(q);
    });

  return (
    <div className="at-wrap">

      {/* ── HEADER ── */}
      <div className="at-header">
        <div>
          <h1 className="at-title">Teacher applications</h1>
          <p className="at-sub">Review and manage teacher applications</p>
        </div>
      </div>

      {/* ── STAT PILLS ── */}
      <div className="at-stats">
        <div className="at-stat">
          <span className="at-stat-num">{counts.all}</span>
          <span className="at-stat-lbl">Total</span>
        </div>
        <div className="at-stat">
          <span className="at-stat-num" style={{ color: "#633806" }}>{counts.pending}</span>
          <span className="at-stat-lbl">Pending</span>
        </div>
        <div className="at-stat">
          <span className="at-stat-num" style={{ color: "#27500A" }}>{counts.approved}</span>
          <span className="at-stat-lbl">Approved</span>
        </div>
        <div className="at-stat">
          <span className="at-stat-num" style={{ color: "#A32D2D" }}>{counts.rejected}</span>
          <span className="at-stat-lbl">Rejected</span>
        </div>
      </div>

      {/* ── SEARCH + TABS ── */}
      <div className="at-toolbar">
        <div className="at-tabs">
          {["all", "pending", "approved", "rejected"].map((tab) => (
            <button
              key={tab}
              className={`at-tab ${activeTab === tab ? "active" : ""}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
              <span className="at-tab-count">{counts[tab] ?? counts.all}</span>
            </button>
          ))}
        </div>
        <input
          className="at-search"
          type="text"
          placeholder="Search by name, city, email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* ── LIST ── */}
      {loading ? (
        <div className="at-loading">Loading...</div>
      ) : filtered.length === 0 ? (
        <div className="at-empty">No applications found</div>
      ) : (
        <div className="at-list">
          {filtered.map((t) => {
            const st = statusStyle(t.status);
            return (
              <div className="at-row" key={t.id}>
                <div className="at-ava">
                  {getInitials(t.name)}
                </div>
                <div className="at-info">
                  <div className="at-name">{t.name}</div>
                  <div className="at-meta">
                    {t.email && <span>{t.email}</span>}
                    {t.city  && <span>{t.city}</span>}
                    {t.qualification && <span>{t.qualification}</span>}
                  </div>
                </div>
                <span className="at-badge" style={{ background: st.bg, color: st.color }}>
                  {st.label}
                </span>
                <div className="at-actions">
                  <button className="at-btn-view" onClick={() => setSelectedTeacher(t)}>
                    View
                  </button>
                  {(t.status === "pending" || !t.status) && (
                    <>
                      <button className="at-btn-approve" onClick={() => { setActionType("approve"); setActionId(t.id); }}>
                        Approve
                      </button>
                      <button className="at-btn-reject" onClick={() => { setActionType("reject"); setActionId(t.id); }}>
                        Reject
                      </button>
                    </>
                  )}
                  {(t.status === "approved" || t.status === "rejected") && (
                    <button className="at-btn-del" onClick={() => { setActionType("delete"); setActionId(t.id); }}>
                      Delete
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ── DETAILS MODAL ── */}
      {selectedTeacher && (
        <div className="at-overlay" onClick={() => setSelectedTeacher(null)}>
          <div className="at-modal at-modal-lg" onClick={(e) => e.stopPropagation()}>
            <div className="at-modal-header">
              <div className="at-modal-ava">{getInitials(selectedTeacher.name)}</div>
              <div>
                <h2 className="at-modal-name">{selectedTeacher.name}</h2>
                <span className="at-badge" style={{ ...statusStyle(selectedTeacher.status) }}>
                  {statusStyle(selectedTeacher.status).label}
                </span>
              </div>
              <button className="at-modal-close" onClick={() => setSelectedTeacher(null)}>✕</button>
            </div>

            <div className="at-modal-grid">
              {[
                ["Email",             selectedTeacher.email],
                ["Phone",             selectedTeacher.phone],
                ["Alt Phone",         selectedTeacher.altPhone],
                ["City",              selectedTeacher.city],
                ["Area",              selectedTeacher.area],
                ["Address",           selectedTeacher.address],
                ["CNIC",              selectedTeacher.cnic],
                ["CNIC Issue Date",   selectedTeacher.cnicIssue],
                ["Date of Birth",     selectedTeacher.dob],
                ["Registration Date", selectedTeacher.registrationDate],
                ["Gender",            selectedTeacher.gender],
                ["Religion",          selectedTeacher.religion],
                ["Qualification",     selectedTeacher.qualification],
                ["Experience",        selectedTeacher.experience],
                ["Preferred Area",    selectedTeacher.prefArea],
                ["Preferred Class",   selectedTeacher.prefClass],
                ["Preferred Time",    selectedTeacher.preferredTime],
                ["Maslak",            selectedTeacher.maslak],
                ["Zoom",              selectedTeacher.zoom],
                ["Laptop",            selectedTeacher.laptop],
                ["Bank Details",      selectedTeacher.bankDetails],
                ["Agreement",         selectedTeacher.agree === 1 ? "Yes" : "No"],
              ].map(([label, value]) => value ? (
                <div className="at-detail-row" key={label}>
                  <span className="at-detail-label">{label}</span>
                  <span className="at-detail-value">{value}</span>
                </div>
              ) : null)}

              {selectedTeacher.bio && (
                <div className="at-detail-row at-detail-full">
                  <span className="at-detail-label">Bio</span>
                  <span className="at-detail-value">{selectedTeacher.bio}</span>
                </div>
              )}
            </div>

            {/* DOCUMENTS / IMAGES */}
            <div className="at-modal-docs">
              {selectedTeacher.documents && (
                <a
                  className="at-doc-link"
                  href={`http://localhost:5000/uploads/${selectedTeacher.documents}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  View documents
                </a>
              )}
              <div className="at-images">
                {selectedTeacher.photo && (
                  <div className="at-img-wrap">
                    <p className="at-img-label">Photo</p>
                    <img src={`http://localhost:5000/uploads/${selectedTeacher.photo}`} alt="photo" />
                  </div>
                )}
                {selectedTeacher.cnicImage && (
                  <div className="at-img-wrap">
                    <p className="at-img-label">CNIC</p>
                    <img src={`http://localhost:5000/uploads/${selectedTeacher.cnicImage}`} alt="cnic" />
                  </div>
                )}
              </div>
            </div>

            <button className="at-modal-close-btn" onClick={() => setSelectedTeacher(null)}>
              Close
            </button>
          </div>
        </div>
      )}

      {/* ── CONFIRM MODAL ── */}
      {actionId && (
        <div className="at-overlay">
          <div className="at-modal">
            <div className={`modal-icon ${actionType === "approve" ? "ok" : actionType === "reject" ? "warn" : "err"}`}>
              {actionType === "approve" ? "✓" : "!"}
            </div>
            <p className="modal-msg">
              {actionType === "approve" && "Approve this teacher application?"}
              {actionType === "reject"  && "Reject this teacher application?"}
              {actionType === "delete"  && "Delete this application permanently?"}
            </p>
            {actionType === "delete" && (
              <p className="modal-sub">This action cannot be undone.</p>
            )}
            <div className="modal-btns">
              <button className="modal-btn-del" onClick={handleConfirmAction}>
                Yes, {actionType}
              </button>
              <button className="modal-btn-cancel" onClick={() => { setActionId(null); setActionType(null); }}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminTeachers;