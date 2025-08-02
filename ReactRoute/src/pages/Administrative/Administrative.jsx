// import React from 'react';
// import "../style/Style.css";
// const grantInAidStaff = [
//   { no: 1, name: 'Shri. Pansare Gorakshanath Namdeo', designation: 'Office Superintendent', mobile: '9011183711', section: 'Administration' },
//   { no: 2, name: 'Shri. Shinde Prabhakar Appaji', designation: 'Head Clerk', mobile: '', section: 'Exam' },
//   { no: 3, name: 'Shri. Wakchaure Vinayak Bimaji', designation: 'Senior Clerk', mobile: '9632664478', section: 'Accountant' },
//   { no: 4, name: 'Smt. Wade Surekha Sopan', designation: 'Junior Clerk', mobile: '9765930624', section: '' },
//   { no: 5, name: 'Shri. Chawade Subhash Sadashiv', designation: 'Junior Clerk', mobile: '', section: 'Salary & Budget, Record' },
//   { no: 6, name: 'Shri. Kadu Raju Hema', designation: 'Junior Clerk', mobile: '', section: '' },
//   { no: 7, name: 'Shri. Gunjal Chandrakant Dasharath', designation: 'Laboratory Assistant', mobile: '9960250392', section: 'Chemistry Lab.' },
//   { no: 8, name: 'Shri. Deshmukh Arvind Gulabrao', designation: 'Laboratory Attendant', mobile: '8209124300', section: 'Physics Lab.' },
//   { no: 9, name: 'Shri. Thorat Rajendra Raosaheb', designation: 'Laboratory Attendant', mobile: '', section: 'Botany Lab.' },
//   { no: 10, name: 'Shri. Thorat Ashok Parbat', designation: 'Laboratory Attendant', mobile: '9922117569', section: 'Zoology Lab.' },
//   { no: 11, name: 'Shri. Pande Subhash Gangrat', designation: 'Laboratory Attendant', mobile: '9765034491', section: 'Physics Lab.' },
//   { no: 12, name: 'Shri. Kadel Madhukar Kathbari', designation: 'Peon', mobile: '9766545024', section: 'Account Section' },
//   { no: 13, name: 'Shri. Gopale Balasaheb Kachru', designation: 'Peon', mobile: '', section: '' },
//   { no: 14, name: 'Shri. Satpal Narayan', designation: 'Peon', mobile: '8390219030', section: 'Staff Room' },
//   { no: 15, name: 'Shri. Shinde Suresh Natha', designation: 'Peon', mobile: '', section: 'Main Cabin' },
//   { no: 16, name: 'Shri. Gore Munesah Houshiram', designation: 'Lib. Attendant', mobile: '', section: 'Library' },
//   { no: 17, name: 'Shri. Patil Suraj Babasaheb', designation: 'Peon', mobile: '', section: 'Library' },
// ];

// const selfFinanceStaff = [
//   { no: 1, name: 'Shri. Deshmukh Sharad Vasantrao', designation: 'Laboratory Assistant', mobile: '9960454154', section: 'Chemistry Lab.' },
//   { no: 2, name: 'Shri. Kolhe Sachin Ramdas', designation: 'Junior Clerk', mobile: '', section: '' },
//   { no: 3, name: 'Shri. Pathan Imran Amir', designation: 'Junior Clerk', mobile: '', section: 'NASHETY Office' },
//   { no: 4, name: 'Miss. Pachpind Vani Yashwant', designation: 'Junior Clerk', mobile: '', section: 'Exam' },
//   { no: 5, name: 'Shri. Wakchaure Shubtle Prakash', designation: 'Junior Clerk', mobile: '', section: 'NASHETY' },
//   { no: 6, name: 'Smt. Gunjal Asha Annasaheb', designation: 'Laboratory Attendant', mobile: '', section: 'Chemistry Dept.' },
//   { no: 7, name: 'Smt. Gosavi Meena Anjuringin', designation: 'Laboratory Attendant', mobile: '', section: '' },
//   { no: 8, name: 'Shri. Taple Mano Uttam', designation: 'Peon', mobile: '', section: '' },
//   { no: 9, name: 'Shri. Bavhan Latt Rafik', designation: 'Peon', mobile: '', section: 'Energy & Environment YCMOU' },
//   { no: 10, name: 'Shri. Bharsakar Santosh Suresh', designation: 'Laboratory Attendant', mobile: '', section: 'Chemistry Section' },
//   { no: 11, name: 'Shri. Phatangre Pravin Gangat', designation: 'Laboratory Attendant', mobile: '', section: 'Physics Lab.' },
//   { no: 12, name: 'Shri. Pachpind Amrit Babasaheb', designation: 'Laboratory Attendant', mobile: '', section: 'Physics Lab.' },
//   { no: 13, name: 'Mr. Wani Aniket Ashok', designation: 'Laboratory Attendant', mobile: '', section: 'Physics Lab.' },
//   { no: 14, name: 'Shri. Dighe Manoj Singrat', designation: 'Laboratory Attendant', mobile: '', section: 'Chemistry Lab.' },
// ];

// const AdministrativeOffice = () => {
//   return (
//     <div className="committee-container">
//       <h3 className="committee-title">Administrative Office</h3>
//       <hr className="underline" />

//       <div className="card-section">
//         <div className="card-heading">About Administrative Office</div>
//         <div className="card-body">
//           <p>
//             The <strong>administration office</strong> is well furnished with large counters to facilitate students and day-to-day activities
//             that are related to financial planning, record keeping & billing, personnel and assistance to students. It has 10 counters with
//             separate PCs and printers. There is an AC meeting hall equipped with LCD Projector. The office is equipped with quality furniture,
//             LANs and a central UPS of 7.5 KVA capacity.
//           </p>
//           <p>
//             College has a College Administration software with student data, salary management etc. College has 100 Mbps internet lease line
//             to facilitate internet to students and administration. College office has 15 PCs, 11 laser printers, 1 copier machine and 3 scanners.
//           </p>
//           <p><strong>Principal:</strong> Dr. D. D. Patil</p>
//         </div>
//       </div>

//       {/* Grant-in-Aid Staff */}
//       <div className="card-section">
//         <div className="card-heading">Administrative Office Staff and Technical Staff (Grant-in-Aid)</div>
//         <div className="table-container">
//           <table className="committee-table">
//             <thead>
//               <tr>
//                 <th>Sr. No.</th>
//                 <th>Name</th>
//                 <th>Designation</th>
//                 <th>Mobile</th>
//                 <th>Section</th>
//               </tr>
//             </thead>
//             <tbody>
//               {grantInAidStaff.map((staff) => (
//                 <tr key={staff.no}>
//                   <td>{staff.no}</td>
//                   <td>{staff.name}</td>
//                   <td>{staff.designation}</td>
//                   <td>{staff.mobile}</td>
//                   <td>{staff.section}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* Self Finance Staff */}
//       <div className="card-section">
//         <div className="card-heading">Administrative Office Staff and Technical Staff (Self-Finance)</div>
//         <div className="table-container">
//           <table className="committee-table">
//             <thead>
//               <tr>
//                 <th>Sr. No.</th>
//                 <th>Name</th>
//                 <th>Designation</th>
//                 <th>Mobile</th>
//                 <th>Section</th>
//               </tr>
//             </thead>
//             <tbody>
//               {selfFinanceStaff.map((staff) => (
//                 <tr key={staff.no}>
//                   <td>{staff.no}</td>
//                   <td>{staff.name}</td>
//                   <td>{staff.designation}</td>
//                   <td>{staff.mobile}</td>
//                   <td>{staff.section}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AdministrativeOffice;
