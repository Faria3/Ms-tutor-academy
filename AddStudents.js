import { useState } from "react";
import axios from "axios";

function AddStudent() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    course: "",
    teacher: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await axios.post("http://localhost:5000/api/add-user", {
      ...formData,
      role: "student"
    });

    alert("Student added successfully!");
  };

  return (
    <div>
      <h2>Add Student</h2>

      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" onChange={handleChange} />
        <input name="email" placeholder="Email" onChange={handleChange} />
        <input name="password" placeholder="Password" onChange={handleChange} />
        <input name="course" placeholder="Course" onChange={handleChange} />
        <input name="teacher" placeholder="Teacher Name" onChange={handleChange} />

        <button type="submit">Add Student</button>
      </form>
    </div>
  );
}

export default AddStudent;