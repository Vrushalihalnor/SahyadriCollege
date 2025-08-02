import React from "react";
import "./Canteen.css"; // Reuse the existing CSS styling
import PhotoGallery from "../Components/PhotoGallery";

export default function YcmouFullInfo() {
  const objectives = [
    "Developing networks using emerging technologies and methods for effective program delivery to the last mile learners in Maharashtra.",
    "Forging convergence of all systems and work for seamless education across national boundaries to develop global collaborations and partnerships.",
    "Promoting national integration, integrated development of our people, and community participation in education and development",
  ];

  const centerData = [
    ["University Website", <a href="https://ycmou.digitaluniversity.ac.in" target="_blank" rel="noopener noreferrer" style={{ color: "#b58b00" }}>ycmou.digitaluniversity.ac.in</a>],
    ["Establishment", "24ᵗʰ June 2002"],
    ["Centre In-Charge", <>
      Prin. Dr. Dinanath .D.Patil<br />
      9420638003<br />
      <a href="mailto:dinanath.patil@gmail.com" style={{ color: "#b58b00" }}>dinanath.patil@gmail.com</a>
    </>],
    ["Centre Coordinator (B.A./B.Com Programme)", <>
      Prof. Vijaykumar Rajkumar Pande<br />
      M.Sc. B.Ed.<br />
      Mobile: 8329261029 / 8657956994<br />
      <a href="mailto:vijaykumarpande111@gmail.com" style={{ color: "#b58b00" }}>vijaykumarpande111@gmail.com</a>
    </>],
    ["Center Assistant", <>
      Mr. Amol Uttam Tapale<br />
      9921126287<br />
      <a href="mailto:amoltapale19@gmail.com" style={{ color: "#b58b00" }}>amoltapale19@gmail.com</a>
    </>],
    ["No. of Part Time Staff", "30"],
    ["No. of Approved Counselors", "30"],
    ["No. of students", <>
      2021-22 ---- 370<br />
      2022-23 ---- 325<br />
      2023-24 ---- 365
    </>],
  ];

  const courses = [
    { sr: 1, name: "Bachelor of Arts (B.A)", code: "G01" },
    { sr: 2, name: "Bachelor of Commerce (B.Com)", code: "G02" },
    { sr: 3, name: "Bachelor of Arts (B.A) (URDU)", code: "G12" },
  ];

  return (
    <div className="committee-container">
      <h2 className="committee-title" style={{ textAlign: "center", color: "#11706d" }}>
        Y.C.M.O.U
      </h2>
      <hr className="underline" />

      {/* About Section */}
      <div className="card-section">
        <h4 className="card-heading">About Y.C.M.O.U</h4>

        <p style={{ fontWeight: "bold", color: "#b58b00", fontSize: "16px" }}>
          Website: ycmou.digitaluniversity.ac.in
        </p>
        <p style={{ fontWeight: "bold", fontSize: "16px" }}>
          Yashwantrao Chavan Maharashtra Open University, Nashik<br />
          Study Centre : S.M.B.S.T College Sangamner (5183A) (422605)<br />
          Tal: Sangamner, Dist.: Ahmadnagar.
        </p>
      </div>

      {/* Goal Section */}
      <div className="card-section">
        <h4 className="card-heading">Goal</h4>
        <p style={{ fontSize: "15px", color: "#333", lineHeight: "1.7" }}>
          The goal of the YCMOU is to become a ‘Mass Varsity’. The University strives to ‘Reach the Unreached’ segments
          of the society thereby providing need-based, academic programs of various levels ranging from certificate to
          Post-Graduate programs.
        </p>
      </div>

      {/* Aim Section */}
      <div className="card-section">
        <h4 className="card-heading">Aim</h4>
        <ul style={{ paddingLeft: "20px", lineHeight: "1.7", fontSize: "15px", color: "#333" }}>
          <li>
            Making affordable higher education available to all those aspiring to it, regardless of previous qualification,
            gender, region, religion or caste;
          </li>
          <li>
            Providing sustainable and high-quality programs across disciplines, at different levels, to meet the diverse
            needs of learners;
          </li>
          <li>
            Effectively using ICT to support learning, provide a flexible system of education, meet the challenges of
            access and equity and facilitate development of a knowledge society.
          </li>
          <li>
            Strengthening the development of resource centre to set a proactive role model for high quality and
            learner-centric open and distance learning system.
          </li>
          <li>
            Sharing professional capabilities and resources to maintain and coordinate standards of distance education.
          </li>
        </ul>
      </div>

      {/* Objective Section */}
      <div className="card-section">
        <h4 className="card-heading">Objective</h4>
        <ul style={{ paddingLeft: "20px", lineHeight: "1.7", fontSize: "15px", color: "#333" }}>
          {objectives.map((obj, idx) => (
            <li key={idx}>{obj}</li>
          ))}
        </ul>
      </div>

      {/* Center Info Table */}
      <div className="table-container" style={{ overflowX: "auto", marginBottom: "40px" }}>
        <table className="committee-table" style={{ maxWidth: "700px", margin: "0 auto" }}>
          <tbody>
            {centerData.map(([label, value], index) => (
              <tr key={index}>
                <td style={{ fontWeight: "bold", width: "40%" }}>{label}</td>
                <td>{value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Courses Available */}
      <div className="card-section">
        <h4 className="card-heading">Course Available</h4>
        <div className="table-container" style={{ maxWidth: "600px", margin: "0 auto" }}>
          <table className="committee-table">
            <thead>
              <tr>
                <th>Sr. No</th>
                <th>Course</th>
                <th>Code</th>
              </tr>
            </thead>
            <tbody>
              {courses.map((course) => (
                <tr key={course.sr}>
                  <td>{course.sr}</td>
                  <td>{course.name}</td>
                  <td>{course.code}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p style={{ textAlign: "center", marginTop: "20px", fontWeight: "bold", fontSize: "16px" }}>
          Counseling Sessions Conducted Regularly on Sunday
        </p>
      </div>
      <PhotoGallery/>
    </div>
  );
}
