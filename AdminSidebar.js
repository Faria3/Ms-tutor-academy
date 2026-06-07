import { useNavigate, useLocation } from "react-router-dom";

function AdminSidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const menuItem = (path, label) => (
    <li
      onClick={() => navigate(path)}
      style={{
        cursor: "pointer",
        margin: "12px 0",
        padding: "10px",
        borderRadius: "6px",
        background: location.pathname === path ? "#334155" : "transparent"
      }}
    >
      {label}
    </li>
  );

  return (
    <div style={{
      width: "240px",
      background: "#0f172a",
      color: "white",
      padding: "20px"
    }}>
      <h2 style={{ marginBottom: "20px" }}>Admin Panel</h2>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {menuItem("/admin", "Dashboard")}
        {menuItem("/admin/users", "Users")}
        {/* {menuItem("/admin/students", "Students")}
        {menuItem("/admin/add-students", "Add Student")} */}
        {menuItem("/admin/teachers", "Teachers")}
        {menuItem("/admin/teacher-management", "Manage Teachers")}
        {menuItem("/admin/add-courses", "Add Course")}
        {menuItem("/admin/demo-requests", "Demo Requests")}   
        {menuItem("/admin/teacher-demo-requests", "Teacher Demo Requests")}
        {menuItem("/admin/tutor-requests", "Student Tutor Requests")} {/* ✅ ADD THIS */}
        {menuItem("/admin/courses", "Course Management")}
        {menuItem("/admin/all-students", "All Students")}
        </ul>

      <button
        onClick={handleLogout}
        style={{
          marginTop: "20px",
          padding: "10px",
          width: "100%",
          background: "#ef4444",
          color: "white",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer"
        }}
      >
        Logout
      </button>
    </div>
  );
}

export default AdminSidebar;