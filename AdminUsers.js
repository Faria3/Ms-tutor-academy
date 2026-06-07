import { useEffect, useState } from "react";
import API from "../../api";
import "./AdminUsers.css";

function AdminUsers() {
  const [users, setUsers]   = useState([]);
  const [form, setForm]     = useState({ name: "", email: "", password: "", role: "admin" });
  const [editId, setEditId] = useState(null);
  const [popup, setPopup]   = useState({ show: false, type: "", user: null });
  const [activeTab, setActiveTab] = useState("all");

  const currentUser = JSON.parse(localStorage.getItem("user"));

  const fetchUsers = async () => {
    try {
      const res = await API.get("/users");
      setUsers(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => { fetchUsers(); }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!editId && currentUser?.email !== "hafizmuhammadibrahim838@gmail.com") {
      setPopup({ show: true, type: "notAllowed" });
      return;
    }
    try {
      if (editId) {
        await API.put(`/users/${editId}`, form);
        setPopup({ show: true, type: "updated" });
      } else {
        await API.post("/create-admin", { ...form });
        setPopup({ show: true, type: "created" });
      }
      setForm({ name: "", email: "", password: "", role: "admin" });
      setEditId(null);
      fetchUsers();
    } catch (err) {
      console.log(err);
      setPopup({ show: true, type: "error" });
    }
  };

  const handleDeleteClick = (user) => {
    if (user.email === "hafizmuhammadibrahim838@gmail.com") {
      setPopup({ show: true, type: "protected" });
      return;
    }
    setPopup({ show: true, type: "delete", user });
  };

  const openPasswordModal = (user) => setPopup({ show: true, type: "password", user });

  const filteredUsers = activeTab === "all"
    ? users
    : users.filter((u) => u.role === activeTab);

  const getInitials = (name = "") =>
    name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);

  const roleStyle = (role) => {
    if (role === "admin")   return { bg: "#EEEDFE", color: "#3C3489" };
    if (role === "teacher") return { bg: "#E1F5EE", color: "#085041" };
    if (role === "student") return { bg: "#E6F1FB", color: "#0C447C" };
    return { bg: "#f0f0f0", color: "#555" };
  };

  const avatarStyle = (role) => {
    if (role === "admin")   return { bg: "#EEEDFE", color: "#3C3489" };
    if (role === "teacher") return { bg: "#E1F5EE", color: "#085041" };
    if (role === "student") return { bg: "#E6F1FB", color: "#0C447C" };
    return { bg: "#f4f4f4", color: "#555" };
  };

  const counts = {
    all:     users.length,
    admin:   users.filter((u) => u.role === "admin").length,
    teacher: users.filter((u) => u.role === "teacher").length,
    student: users.filter((u) => u.role === "student").length,
  };

  return (
    <div className="au-wrap">
      <div className="au-header">
        <div>
          <h1 className="au-title">User management</h1>
          <p className="au-sub">Manage admins, teachers and students</p>
        </div>
      </div>

      <div className="au-stats">
        <div className="au-stat">
          <span className="au-stat-num">{counts.all}</span>
          <span className="au-stat-lbl">Total users</span>
        </div>
        <div className="au-stat">
          <span className="au-stat-num" style={{ color: "#3C3489" }}>{counts.admin}</span>
          <span className="au-stat-lbl">Admins</span>
        </div>
        <div className="au-stat">
          <span className="au-stat-num" style={{ color: "#085041" }}>{counts.teacher}</span>
          <span className="au-stat-lbl">Teachers</span>
        </div>
        <div className="au-stat">
          <span className="au-stat-num" style={{ color: "#0C447C" }}>{counts.student}</span>
          <span className="au-stat-lbl">Students</span>
        </div>
      </div>

      <div className="au-body">
        <div className="au-form-card">
          <h3 className="au-form-title">{editId ? "Update user" : "Add new user"}</h3>
          <form onSubmit={handleSubmit}>
            <div className="au-field">
              <label>Full name</label>
              <input name="name" placeholder="e.g. Sara Ahmed" value={form.name} onChange={handleChange} required />
            </div>
            <div className="au-field">
              <label>Email address</label>
              <input type="email" name="email" placeholder="e.g. sara@email.com" value={form.email} onChange={handleChange} required />
            </div>
            <div className="au-field">
              <label>Password</label>
              <input type="password" name="password" placeholder="Min 6 characters" value={form.password} onChange={handleChange} required />
            </div>
            <div className="au-field">
              <label>Role</label>
              <select name="role" value={form.role} onChange={handleChange}>
                <option value="admin">Admin</option>
                <option value="teacher">Teacher</option>
                <option value="student">Student</option>
              </select>
            </div>
            <button type="submit" className="au-submit-btn">
              {editId ? "Update user" : "Create user"}
            </button>
            {editId && (
              <button type="button" className="au-cancel-btn"
                onClick={() => { setEditId(null); setForm({ name: "", email: "", password: "", role: "admin" }); }}>
                Cancel
              </button>
            )}
          </form>
          <div className="au-note">
            <span className="au-note-dot" />
            Teacher and student panels coming soon
          </div>
        </div>

        <div className="au-table-card">
          <div className="au-tabs">
            {["all", "admin", "teacher", "student"].map((tab) => (
              <button key={tab} className={`au-tab ${activeTab === tab ? "active" : ""}`} onClick={() => setActiveTab(tab)}>
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
                <span className="au-tab-count">{counts[tab]}</span>
              </button>
            ))}
          </div>

          <div className="au-list">
            {filteredUsers.length === 0 ? (
              <div className="au-empty">No users found</div>
            ) : (
              filteredUsers.map((u) => {
                const av = avatarStyle(u.role);
                const rl = roleStyle(u.role);
                return (
                  <div className="au-row" key={u.id}>
                    <div className="au-ava" style={{ background: av.bg, color: av.color }}>
                      {getInitials(u.name)}
                    </div>
                    <div className="au-info">
                      <div className="au-name">{u.name}</div>
                      <div className="au-email">{u.email}</div>
                    </div>
                    <span className="au-role-badge" style={{ background: rl.bg, color: rl.color }}>
                      {u.role}
                    </span>
                    <div className="au-actions">
                      <button className="au-btn-pass" onClick={() => openPasswordModal(u)}>Password</button>
                      <button className="au-btn-del" onClick={() => handleDeleteClick(u)}>Delete</button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>

      {popup.show && (
        <div className="au-overlay">
          <div className="au-modal">
            {popup.type === "created"    && <><div className="modal-icon ok">✓</div><p className="modal-msg">User created successfully</p></>}
            {popup.type === "updated"    && <><div className="modal-icon ok">✓</div><p className="modal-msg">User updated successfully</p></>}
            {popup.type === "error"      && <><div className="modal-icon err">!</div><p className="modal-msg">Something went wrong</p></>}
            {popup.type === "notAllowed" && <><div className="modal-icon err">!</div><p className="modal-msg">Only main admin can create users</p></>}
            {popup.type === "protected"  && <><div className="modal-icon err">!</div><p className="modal-msg">Cannot delete the main admin</p></>}

            {popup.type === "delete" && (
              <>
                <div className="modal-icon warn">!</div>
                <p className="modal-msg">Delete <strong>{popup.user.name}</strong>?</p>
                <p className="modal-sub">This action cannot be undone.</p>
                <div className="modal-btns">
                  <button className="modal-btn-del" onClick={async () => {
                    await API.delete(`/users/${popup.user.id}`);
                    fetchUsers();
                    setPopup({ show: false });
                  }}>Yes, delete</button>
                  <button className="modal-btn-cancel" onClick={() => setPopup({ show: false })}>Cancel</button>
                </div>
              </>
            )}

            {popup.type === "password" && (
              <PasswordModal user={popup.user} close={() => setPopup({ show: false })} />
            )}

            {!["delete", "password"].includes(popup.type) && (
              <button className="modal-close-btn" onClick={() => setPopup({ show: false })}>Close</button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminUsers;

function PasswordModal({ user, close }) {
  const [oldPass, setOldPass] = useState("");
  const [newPass, setNewPass] = useState("");

  const updatePassword = async () => {
    try {
      await API.put(`/change-password/${user.id}`, {
        oldPassword: oldPass,
        newPassword: newPass,
      });
      close();
    } catch {
      alert("Wrong old password ❌");
    }
  };

  return (
    <>
      <h3 className="modal-heading">Change password</h3>
      <p className="modal-sub" style={{ marginBottom: "1rem" }}>for {user.name}</p>
      <div className="au-field">
        <label>Old password</label>
        <input type="password" placeholder="Current password" value={oldPass} onChange={(e) => setOldPass(e.target.value)} />
      </div>
      <div className="au-field">
        <label>New password</label>
        <input type="password" placeholder="New password" value={newPass} onChange={(e) => setNewPass(e.target.value)} />
      </div>
      <div className="modal-btns">
        <button className="modal-btn-del" style={{ background: "#534AB7", borderColor: "#534AB7", color: "#fff" }} onClick={updatePassword}>
          Update password
        </button>
        <button className="modal-btn-cancel" onClick={close}>Cancel</button>
      </div>
    </>
  );
}