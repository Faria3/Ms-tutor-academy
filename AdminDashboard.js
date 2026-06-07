import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../api";
import "./AdminDashboard.css";

function AdminDashboard() {
  const navigate = useNavigate();
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long", year: "numeric", month: "long", day: "numeric",
  });

  const [stats, setStats] = useState({
    students: 0, teachers: 0, demoRequests: 0,
    teacherRequests: 0, studentRequests: 0, courses: 0,
  });
 
  const [darkMode, setDarkMode] = useState(
  localStorage.getItem("theme") === "dark"
); 

const toggleTheme = () => {
  const newTheme = !darkMode;
  setDarkMode(newTheme);
  localStorage.setItem("theme", newTheme ? "dark" : "light");
};
  const [recentActivity, setRecentActivity] = useState([]);
  const [pendingApprovals, setPendingApprovals] = useState([]);

  const fetchStats = async () => {
    try {
      const [studentsRes, demoRes, teachersRes, teacherAppsRes, tutorRequestsRes, coursesRes] =
        await Promise.all([
          API.get("/students"),
          API.get("/demo-requests"),
          API.get("/teachers"),
          API.get("/tutor-applications"),
          API.get("/tutor-requests"),
          API.get("/courses"),
        ]);

      setStats({
        students: studentsRes.data.length,
        teachers: teachersRes.data.length,
        demoRequests: demoRes.data.length,
        teacherRequests: teacherAppsRes.data.length,
        studentRequests: tutorRequestsRes.data.length,
        courses: coursesRes.data.length,
      });

      // Build recent activity from latest entries
      const activities = [
        ...studentsRes.data.slice(-2).map((s) => ({
          initials: getInitials(s.name),
          name: s.name,
          sub: "New student registered",
          color: "#EEEDFE",
          textColor: "#3C3489",
          time: "recent",
        })),
        ...demoRes.data.slice(-2).map((d) => ({
          initials: getInitials(d.name),
          name: d.name,
          sub: `Demo request — ${d.subject || ""}`,
          color: "#FAEEDA",
          textColor: "#633806",
          time: "recent",
        })),
      ];
      setRecentActivity(activities.slice(0, 5));

      // Build pending approvals
      const pending = [
        ...demoRes.data
          .filter((d) => d.status === "pending" || !d.status)
          .slice(0, 3)
          .map((d) => ({
            title: `Demo — ${d.subject || "General"}`,
            sub: d.name,
            status: d.status || "pending",
          })),
        ...teacherAppsRes.data
          .filter((t) => t.status === "pending" || !t.status)
          .slice(0, 2)
          .map((t) => ({
            title: "Teacher application",
            sub: t.name,
            status: t.status || "pending",
          })),
      ];
      setPendingApprovals(pending.slice(0, 5));

    } catch (err) {
      console.error("Error fetching stats:", err);
    }
  };

  useEffect(() => { fetchStats(); }, []);

  const getInitials = (name = "") =>
    name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);

  const statusBadge = (status) => {
    if (status === "approved") return { label: "Approved", cls: "b-ok" };
    if (status === "rejected") return { label: "Rejected", cls: "b-no" };
    return { label: "Pending", cls: "b-pend" };
  };

  return ( 
    
<div className={`dash ${darkMode ? "dark" : ""}`}>      {/* ── TOP BAR ── */}
      <div className="topbar-actions">
  <button className="theme-toggle" onClick={toggleTheme}>
    {darkMode ? "🌙 Dark" : "☀️ Light"}
  </button>

  <div className="admin-badge">
    <span className="online-dot" />
    Admin
  </div>
</div>

      {/* ── STATS ── */}
      <p className="section-label">Overview</p>
      <div className="stats-grid">

        <div className="stat-card" onClick={() => navigate("/admin/all-students")}>
          <div className="stat-icon" style={{ background: "#EEEDFE" }}>
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
              <circle cx="8" cy="5" r="3" stroke="#534AB7" strokeWidth="1.5" />
              <path d="M2 14c0-3.314 2.686-5 6-5s6 1.686 6 5" stroke="#534AB7" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </div>
          <div className="stat-num">{stats.students}</div>
          <div className="stat-lbl">Total students</div>
          <span className="stat-tag green-tag">enrolled</span>
        </div>

        <div className="stat-card" onClick={() => navigate("/admin/teachers")}>
          <div className="stat-icon" style={{ background: "#E1F5EE" }}>
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
              <circle cx="8" cy="5" r="3" stroke="#0F6E56" strokeWidth="1.5" />
              <path d="M2 14c0-3.314 2.686-5 6-5s6 1.686 6 5" stroke="#0F6E56" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </div>
          <div className="stat-num">{stats.teachers}</div>
          <div className="stat-lbl">Total teachers</div>
          <span className="stat-tag green-tag">active</span>
        </div>

        <div className="stat-card" onClick={() => navigate("/admin/demo-requests")}>
          <div className="stat-icon" style={{ background: "#FAEEDA" }}>
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
              <rect x="2" y="3" width="12" height="10" rx="2" stroke="#854F0B" strokeWidth="1.5" />
              <path d="M5 7h6M5 10h4" stroke="#854F0B" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </div>
          <div className="stat-num">{stats.demoRequests}</div>
          <div className="stat-lbl">Demo requests</div>
          <span className="stat-tag gray-tag">total</span>
        </div>

        <div className="stat-card" onClick={() => navigate("/admin/courses")}>
          <div className="stat-icon" style={{ background: "#E6F1FB" }}>
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
              <rect x="2" y="2" width="12" height="12" rx="2" stroke="#185FA5" strokeWidth="1.5" />
              <path d="M5 8h6M8 5v6" stroke="#185FA5" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </div>
          <div className="stat-num">{stats.courses}</div>
          <div className="stat-lbl">Total courses</div>
          <span className="stat-tag green-tag">available</span>
        </div>

        <div className="stat-card" onClick={() => navigate("/admin/tutor-requests")}>
          <div className="stat-icon" style={{ background: "#FCEBEB" }}>
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
              <path d="M8 2l1.5 3 3.5.5-2.5 2.5.5 3.5L8 10l-3 1.5.5-3.5L3 5.5 6.5 5z" stroke="#A32D2D" strokeWidth="1.3" />
            </svg>
          </div>
          <div className="stat-num">{stats.studentRequests}</div>
          <div className="stat-lbl">Tutor requests</div>
          <span className="stat-tag red-tag">review needed</span>
        </div>

        <div className="stat-card" onClick={() => navigate("/admin/teacher-management")}>
          <div className="stat-icon" style={{ background: "#FBEAF0" }}>
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
              <path d="M13 5H3a1 1 0 00-1 1v6a1 1 0 001 1h10a1 1 0 001-1V6a1 1 0 00-1-1z" stroke="#993556" strokeWidth="1.5" />
              <path d="M11 5V4a2 2 0 00-2-2H7a2 2 0 00-2 2v1" stroke="#993556" strokeWidth="1.5" />
            </svg>
          </div>
          <div className="stat-num">{stats.teacherRequests}</div>
          <div className="stat-lbl">Teacher apps</div>
          <span className="stat-tag gray-tag">applications</span>
        </div>

      </div>

      {/* ── RECENT ACTIVITY + PENDING ── */}
      <div className="two-col">
        <div>
          <p className="section-label">Recent activity</p>
          <div className="card">
            {recentActivity.length === 0 ? (
              <p className="empty-msg">No recent activity</p>
            ) : (
              recentActivity.map((a, i) => (
                <div className="act-row" key={i}>
                  <div className="ava" style={{ background: a.color, color: a.textColor }}>
                    {a.initials}
                  </div>
                  <div className="act-info">
                    <div className="act-name">{a.name}</div>
                    <div className="act-sub">{a.sub}</div>
                  </div>
                  <div className="act-time">recent</div>
                </div>
              ))
            )}
          </div>
        </div>

        <div>
          <p className="section-label">Pending approvals</p>
          <div className="card">
            {pendingApprovals.length === 0 ? (
              <p className="empty-msg">Nothing pending</p>
            ) : (
              pendingApprovals.map((a, i) => {
                const badge = statusBadge(a.status);
                return (
                  <div className="act-row" key={i}>
                    <div className="act-info">
                      <div className="act-name">{a.title}</div>
                      <div className="act-sub">{a.sub}</div>
                    </div>
                    <span className={`badge ${badge.cls}`}>{badge.label}</span>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>

      {/* ── QUICK ACTIONS ── */}
      <p className="section-label">Quick actions</p>
      <div className="qa-grid">
        <button className="qa-btn" onClick={() => navigate("/admin/all-students")}>
          <span className="qa-dot" style={{ background: "#534AB7" }} />
          Add student
        </button>
        <button className="qa-btn" onClick={() => navigate("/admin/add-courses")}>
          <span className="qa-dot" style={{ background: "#1D9E75" }} />
          Add course
        </button>
        <button className="qa-btn" onClick={() => navigate("/admin/demo-requests")}>
          <span className="qa-dot" style={{ background: "#BA7517" }} />
          Demo requests
        </button>
        <button className="qa-btn" onClick={() => navigate("/admin/teachers")}>
          <span className="qa-dot" style={{ background: "#185FA5" }} />
          Approve teacher
        </button>
        <button className="qa-btn" onClick={() => navigate("/admin/tutor-requests")}>
          <span className="qa-dot" style={{ background: "#D4537E" }} />
          Tutor requests
        </button>
        <button className="qa-btn" onClick={() => navigate("/admin/users")}>
          <span className="qa-dot" style={{ background: "#888780" }} />
          Manage admins
        </button>
      </div>
    </div>
  );
}

export default AdminDashboard;