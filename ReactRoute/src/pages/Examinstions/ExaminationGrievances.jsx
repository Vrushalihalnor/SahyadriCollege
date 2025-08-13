import React from "react";
import "./ExaminationGrievances.css";
import ExaminationGrievancesT1 from "./ExaminationGrievancesT1";

function ExaminationGrievances() {
  return (
    <div className="exam-container">
      <h2 className="heading">Examination Grievances Redresses Cell</h2>
      <div className="divider"></div>

      <p>Examination Copy Case Committee</p>
        <ExaminationGrievancesT1 />

      <p>Students Copy Case:</p>
      <ul>
        <li>
          <a
            href="http://www.smbstcollege.com/uploads/page_files/University_Copy_case_2013-18.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            Click To View The Documents
          </a>
        </li>
        <li>
          <a
            href="http://exam.unipune.ac.in/Pages/UnfairMeans.html"
            target="_blank"
            rel="noopener noreferrer"
          >
            University Notice for Unfair Means (Copy Case)
          </a>
        </li>
      </ul>

      <p>Examination Grievances Redresses Cell Committee</p>
        <ExaminationGrievancesT1 />
      

      <p>Students Grievances</p>
      <ul>
        <li>
          <a
            href="http://www.smbstcollege.com/uploads/page_files/University_College_laver_Grievances_2013-2018.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            Click To View The Documents
          </a>
        </li>
      </ul>
    </div>
  );
}

export default ExaminationGrievances;
