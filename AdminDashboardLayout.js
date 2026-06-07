import AdminSidebar from "../components/AdminSidebar";

function AdminDashboardLayout({ children }) {
  return (
    <div style={{ display: "flex", height: "110vh" }}>

      {/* Sidebar */}
      <AdminSidebar />

      {/* Main Content */}
      <div style={{ flex: 1, padding: "20px", background: "#f1f5f9" }}>
        {children}
      </div>

    </div>
  );
}

export default AdminDashboardLayout;