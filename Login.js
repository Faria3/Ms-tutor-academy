import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";
import "./Login.css";

function Login() {
  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [error, setError]       = useState("");
  const [loading, setLoading]   = useState(false);
  const navigate = useNavigate();

  const handleLogin = async () => {
    setError("");
    setLoading(true);
    try {
      const res = await API.post("/login", { email, password });
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user",  JSON.stringify(res.data.user));
      localStorage.setItem("role",  res.data.user.role);

      const role = res.data.user.role;
      if (role === "admin")        navigate("/admin");
      else if (role === "student") navigate("/student");
      else if (role === "teacher") navigate("/teacher");
      else setError("Unknown role");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed ❌");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleLogin();
  };

  return (
    <div className="login-wrap">
      <div className="login-card">

        {/* ── LOGO / BRAND ── */}
        <div className="login-brand">
          <div className="login-logo">TA</div>
          <h1 className="login-title">Tutors Academy</h1>
          <p className="login-sub">Sign in to your account</p>
        </div>

        {/* ── FORM ── */}
        <div className="login-form">
          <div className="lf-field">
            <label>Email address</label>
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={handleKeyDown}
            />
          </div>

          <div className="lf-field">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={handleKeyDown}
            />
          </div>

          {error && (
            <div className="login-error">
              <span>!</span> {error}
            </div>
          )}

          <button
            className="login-btn"
            onClick={handleLogin}
            disabled={loading}
          >
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </div>

        {/* ── FOOTER NOTE ── */}
        <p className="login-note">
          Only authorized users can access this platform.
        </p>
      </div>
    </div>
  );
}

export default Login;