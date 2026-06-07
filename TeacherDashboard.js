import { useNavigate } from "react-router-dom";

function TeacherDashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear(); // remove user + role
    navigate("/login");   // redirect to login
  };

  return (
    <div>
      <h1>Teacher Dashboard</h1>

      <button onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
}

export default TeacherDashboard;