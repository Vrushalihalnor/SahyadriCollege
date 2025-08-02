// import React, { useState } from "react";
// import "./TeachingStaff.css";

// const staffData = [
//   {
//     name: "Dr. Vilas S. Kolhe",
//     designation: "Assistant Professor & HOD",
//     contact: "9421436804",
//     email: "vilaskolhed65@gmail.com",
//     department: "English",
//     photo: "/staff/vilas.jpg",
//     bio: "Dr. Kolhe has been serving in the English department for over 15 years with a focus on literature and communication skills."
//   },
//   {
//     name: "Dr. Shobha B. Bonde",
//     designation: "Head, Dept. of Chemistry",
//     contact: "9662872511",
//     email: "bondeshobha@gmail.com",
//     department: "Chemistry",
//     photo: "/staff/shobha.jpg",
//     bio: "Dr. Bonde leads the Chemistry department, specializing in organic synthesis and research in chemical education."
//   },
//   {
//     name: "Prof. Dr. Rajdeo Timbak Patil",
//     designation: "Professor & Head",
//     contact: "9422641895",
//     email: "timbak.rajdeo@gmail.com",
//     department: "History",
//     photo: "/staff/rajdeo.jpg",
//     bio: "Prof. Rajdeo has been guiding History research scholars and publishing papers on Indian heritage for over 20 years."
//   },
//   // Add more staff...
// ];

// const Research= () => {
//   const [selectedDept, setSelectedDept] = useState("All");
//   const [selectedStaff, setSelectedStaff] = useState(null);

//   const filteredStaff =
//     selectedDept === "All"
//       ? staffData
//       : staffData.filter((staff) => staff.department === selectedDept);

//   return (
//     <div className="teaching-staff-container">
//       <h1 className="page-title">Teaching Staff</h1>
//       <p className="page-subtitle">
//         Meet our experienced teaching staff who are dedicated to academic excellence and student growth.
//       </p>

//       {/* Filters */}
//       <div className="filters">
//         {["All", "English", "Chemistry", "History"].map((dept) => (
//           <button
//             key={dept}
//             className={`filter-btn ${selectedDept === dept ? "active" : ""}`}
//             onClick={() => setSelectedDept(dept)}
//           >
//             {dept}
//           </button>
//         ))}
//       </div>

//       {/* Staff Cards */}
//       <div className="staff-grid">
//         {filteredStaff.map((staff, index) => (
//           <div key={index} className="staff-card">
//             <img src={staff.photo} alt={staff.name} className="staff-photo" />
//             <h3>{staff.name}</h3>
//             <p className="designation">{staff.designation}</p>
//             <p className="contact">{staff.contact}</p>
//             <p className="email">{staff.email}</p>
//             <p className="department">{staff.department}</p>
//             <button
//               className="view-bio-btn"
//               onClick={() => setSelectedStaff(staff)}
//             >
//               View Bio
//             </button>
//           </div>
//         ))}
//       </div>

//       {/* Modal for Bio */}
//       {selectedStaff && (
//         <div className="modal-overlay" onClick={() => setSelectedStaff(null)}>
//           <div className="modal-content" onClick={(e) => e.stopPropagation()}>
//             <h2>{selectedStaff.name}</h2>
//             <p><strong>{selectedStaff.designation}</strong></p>
//             <p>{selectedStaff.bio}</p>
//             <button className="close-btn" onClick={() => setSelectedStaff(null)}>
//               Close
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default TeachingStaff;
