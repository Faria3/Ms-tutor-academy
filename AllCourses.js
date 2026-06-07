// import { useEffect, useState } from "react";
// import API from "../../api";

// function AllCourses() {
//   const [courses, setCourses] = useState([]);

//   const fetchCourses = async () => {
//     try {
//       const res = await API.get("/courses");
//       setCourses(res.data);
//     } catch (err) {
//       console.log(err);
//     }
//   };

//   useEffect(() => {
//     fetchCourses();
//   }, []);

//   return (
//     <div style={{ padding: "30px" }}>
//       <h2>All Courses 📚</h2>

//       {courses.length === 0 ? (
//         <p>No courses found</p>
//       ) : (
//         courses.map((course) => (
//           <div key={course.id || course._id}>
//             <h3>{course.title}</h3>
//             <p>{course.description}</p>
//             <p><b>Teacher:</b> {course.teacher}</p>
//           </div>
//         ))
//       )}
//     </div>
//   );
// }

// export default AllCourses;