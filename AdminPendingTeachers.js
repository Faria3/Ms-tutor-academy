import { useEffect, useState } from "react";
import axios from "axios";

function AdminPendingTeachers() {
  const [teachers, setTeachers] = useState([]);

  const fetchTeachers = async () => {
    const res = await axios.get("http://localhost:5000/api/pending-teachers");
    setTeachers(res.data);
  };

  useEffect(() => {
    fetchTeachers();
  }, []);

  const approve = async (id) => {
    await axios.put(`http://localhost:5000/api/approve-teacher/${id}`);
    fetchTeachers();
  };

  const reject = async (id) => {
    await axios.put(`http://localhost:5000/api/reject-teacher/${id}`);
    fetchTeachers();
  };

  return (
    <div>
      <h2>Pending Teachers</h2>

      {teachers.map((t) => (
        <div key={t._id} style={{ border: "1px solid gray", margin: 10, padding: 10 }}>
          
          <img
            src={`http://localhost:5000/uploads/${t.photo}`}
            width="100"
          />

          <h3>{t.name}</h3>
          <p>{t.email}</p>
          <p>{t.subjects?.join(", ")}</p>

          <button onClick={() => approve(t._id)}>Approve</button>
          <button onClick={() => reject(t._id)}>Reject</button>
        </div>
      ))}
    </div>
  );
}

export default AdminPendingTeachers;