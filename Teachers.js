// import { useState } from "react";
// import "./FindTutor.css";

// function Teachers() {
//   const [showForm, setShowForm] = useState(false);
//   const [selectedTeacher, setSelectedTeacher] = useState(null);

//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     subject: "",
//     mode: ""
//   });

//   const [error, setError] = useState("");

//   // ✅ Dummy teacher (for now)
//   const teacher = {
//     name: "Ali Khan",
//     email: "teacher@gmail.com"
//   };

//   // ✅ OPEN FORM
//   const openForm = (teacher) => {
//     setSelectedTeacher(teacher);
//     setShowForm(true);
//     setError("");
//   };

//   // ✅ HANDLE INPUT
//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   // ✅ SUBMIT FORM
//   const handleSubmit = async () => {
//     if (!form.name || !form.email || !form.phone) {
//       setError("Please fill required fields");
//       return;
//     }

//     try {
//       const res = await fetch("http://localhost:5000/api/book-demo", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json"
//         },
//         body: JSON.stringify({
//           ...form,
//           teacherEmail: selectedTeacher.email,
//           teacherName: selectedTeacher.name
//         })
//       });

//       const data = await res.json();

//       if (!res.ok) {
//         throw new Error(data.error || "Something went wrong");
//       }

//       alert("Request sent successfully ✅");

//       // reset form
//       setShowForm(false);
//       setForm({
//         name: "",
//         email: "",
//         phone: "",
//         subject: "",
//         mode: ""
//       });

//     } catch (err) {
//       console.log(err);
//       setError("Failed to send request ❌");
//     }
//   };

//   return (
//     <div className="container">
//       <h1>Our Teachers 👩‍🏫</h1>

//       {/* ✅ TEACHER CARD */}
//       <div className="card">
//         <h3>{teacher.name}</h3>

//         <button
//           className="btn"
//           onClick={() => openForm(teacher)}
//         >
//           Book Demo
//         </button>
//       </div>

//       {/* ✅ POPUP FORM */}
//       {showForm && selectedTeacher && (
//         <div className="popup">
//           <div className="form-box">

//             <h2>Book Demo with {selectedTeacher.name}</h2>

//             <input
//               type="text"
//               name="name"
//               placeholder="Your Name"
//               value={form.name}
//               onChange={handleChange}
//             />

//             <input
//               type="email"
//               name="email"
//               placeholder="Your Email"
//               value={form.email}
//               onChange={handleChange}
//             />

//             <input
//               type="text"
//               name="phone"
//               placeholder="Phone Number"
//               value={form.phone}
//               onChange={handleChange}
//             />

//             <input
//               type="text"
//               name="subject"
//               placeholder="Subject"
//               value={form.subject}
//               onChange={handleChange}
//             />

//             <select
//               name="mode"
//               value={form.mode}
//               onChange={handleChange}
//             >
//               <option value="">Select Mode</option>
//               <option value="Home Tuition">Home Tuition</option>
//               <option value="Online Tuition">Online Tuition</option>
//             </select>

//             {error && <p className="error">{error}</p>}

//             <button className="btn" onClick={handleSubmit}>
//               Submit Request
//             </button>

//             <button onClick={() => setShowForm(false)}>
//               Close
//             </button>

//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// export default Teachers;
// // ✔ Tutor submits → saved as pending
// // ✔ Admin sees in Pending Teachers
// // ✔ Admin clicks Approve
// // ✔ Teacher moves to:

// // Admin → Teachers list

// // Public /teachers page

// // ✔ Each teacher has Book Demo button