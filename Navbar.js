import { useState, useRef, useEffect } from "react";
import { useNavigate, NavLink } from "react-router-dom";
import "./Navbar.css"; 
import { Link } from "react-router-dom";
import logo from "../assets/academyLogo.png"; 
function Navbar() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef();
  const navigate = useNavigate();

  const handleClose = () => setOpen(false);

  // 🔥 Close when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <nav className="navbar">
      <div className="nav-container">

        {/* LOGO */}
          <Link to="/">
          <img src={logo} alt="Tutor Academy" className="logo" />
        </Link>
        {/* HAMBURGER */}
        <div className="hamburger" onClick={() => setOpen(!open)}>
          ☰
        </div>

        {/* MENU */}
        <div ref={menuRef} className={`nav-menu ${open ? "show" : ""}`}>

          {/* LINKS */}
          <ul className="nav-links">
            <li>
              <NavLink to="/" onClick={handleClose}>Home</NavLink>
            </li> 
            <li>
              <NavLink to="/TestPrepration" onClick={handleClose}>Test Preparation</NavLink>
            </li> 
            <li>
              <NavLink to="/courses" onClick={handleClose}>Courses</NavLink>
            </li> 
             
             <li>
              <NavLink to="/tutoring-jobs" onClick={handleClose}>Tutoring Jobs</NavLink>
            </li>
            {/* <li>
              <NavLink to="/teachers" onClick={handleClose}>Teachers</NavLink>
            </li> */}
            <li>
              <NavLink 
                to="/register-tutor" 
                className="tutor-link"
                onClick={handleClose}
              >
                Become Tutor
              </NavLink>
            </li>
          </ul>

          {/* BUTTONS */}
           <div className="nav-buttons">
             <button
              className="btn outline"
              onClick={() => {
                handleClose();
                navigate("/login");
              }}
            >
              Login
            </button>   

         

            <button
              className="btn primary find-btn"
              onClick={() => {
                handleClose();
                navigate("/find-tutor");
              }}
            >
              <span className="icon">🔍</span>
              Find Tutor
            </button>
          </div>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;