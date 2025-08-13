import React from "react";
import "./StudentWelfare.css";

const StudentWelfare = () => {
  return (
    <div className="committee-container">
      <h2 className="committee-title">Student Welfare</h2>
      {/* <hr className="underline" /> */}

      <div className="card-section">
        <div className="card-heading">ABOUT STUDENT WELFARE</div>
        <div className="card-body">
          <ul className="hygiene-list">
            <li>The student welfare department was established in SPPU, Pune in 1974.</li>
            <li>The student welfare department was established in SMBST College in 2006.</li>
            <li>All educational and Cultural activity are being run under student welfare scheme.</li>
            <li>Educational, Cultural, Social, Syllabus oriented courses, skill based programs are organized under this scheme.</li>
            <li>Under the Earn and Learn Scheme provides facility for economically weaker students to make bright future.</li>
          </ul>
        </div>
      </div>

      <div className="card-section">
        <div className="card-heading">STUDENT SAFETY INSURANCE</div>
        <div className="card-body">
          <p>
            Savitribai Phule University Pune, Student Development Board has launched the Student Protection,
            Insurance Scheme for College and Post-graduate Students from 1992-93.
            <br />
            To avail the scheme, every student gets a security insurance of Rs. 10.
          </p>

          <div className="table-container">
            <table className="committee-table">
              <thead>
                <tr>
                  <th>Sr. No</th>
                  <th>Year</th>
                  <th>Student Name</th>
                  <th>Type</th>
                  <th>Insurance Sanction (Rs)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1</td>
                  <td>2019-20</td>
                  <td>Pagar Avinash Bhaskar</td>
                  <td>Injure</td>
                  <td>45,200/-</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentWelfare;
