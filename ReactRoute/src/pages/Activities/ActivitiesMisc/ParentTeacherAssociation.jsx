import React from "react";
import "./ParentTeacherAssociation.css";

const ParentTeacherAssociation = () => {
  return (
    <div className="pta-container">
      <h2 className="pta-title">Parent Teacher Association</h2>
      <hr className="underline" />

      <div className="pta-box">
        <h3 className="pta-header">About Parent Teacher Association</h3>
        <p>
          Parent Teacher Association organizes parent teacher meets in every academic year to facilitate the parental participation in the college. The main purpose of the Parent Teacher Association is to create a common platform, where teachers and parents come together to enrich student’s educational experiences and discuss variety of issues regarding all round development of students. It helps to maintain harmonious relations between parent, teacher and student. It also focus on growth and development of the college. Parent’s meet is organized in every academic year to inform students progress and performance to their parents.
        </p>
      </div>

      <div className="pta-box">
        <h3 className="pta-header">Parent Teacher Association Committee</h3>
        <div className="table-container">
          <table className="pta-table">
            <thead>
              <tr>
                <th>Sr. No</th>
                <th>Member</th>
                <th>Qualification</th>
                <th>Designation</th>
                <th>Mobile</th>
                <th>E-mail ID</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1</td>
                <td>Dr. S.Y. Brahmane</td>
                <td>M.A., Ph.D.</td>
                <td>Asst. Prof.</td>
                <td>9359110910</td>
                <td>sybrahmane@gmail.com</td>
              </tr>
              <tr>
                <td>2</td>
                <td>Mr. S.B. Sarve</td>
                <td>M.Sc. B.Ed.</td>
                <td>Asst. Prof.</td>
                <td>9370139131</td>
                <td>sarve.s@rediffmail.com</td>
              </tr>
              <tr>
                <td>3</td>
                <td>Mr. V.P. Kuche</td>
                <td>M.Sc. B.Ed.</td>
                <td>Asst. Prof.</td>
                <td>8390954521</td>
                <td>vijaykumarkuche1011@gmail.com</td>
              </tr>
              <tr>
                <td>4</td>
                <td>Mr. P.E. Patil</td>
                <td>M.Com.</td>
                <td>Asst. Prof.</td>
                <td>7020587892</td>
                <td>patileknath8@gmail.com</td>
              </tr>
              <tr>
                <td>5</td>
                <td>Mr. D.C. Tambe</td>
                <td>M.Sc.(Comp.Sc.)</td>
                <td>Asst. Prof.</td>
                <td>7387525482</td>
                <td>tambeakash348@gmail.com</td>
              </tr>
              <tr>
                <td>6</td>
                <td>Mr. M.S.B. Khammar</td>
                <td>MBM (Marketing)</td>
                <td>Asst. Prof.</td>
                <td>9960853278</td>
                <td>satishkhammar@gmail.com</td>
              </tr>
              <tr>
                <td>7</td>
                <td>Mr. D.S. Thorat</td>
                <td>M.Sc.(Comp.Sc.)</td>
                <td>Asst. Prof.</td>
                <td>9049434915</td>
                <td>dsbhorad19@gmail.com</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="pta-box">
        <h3 className="pta-header">List of Issues Discussed:-</h3>
        <ol>
          <li>General information about college facilities and strategies planned for the academic year</li>
          <li>Student Attendance</li>
          <li>Internal assessment and test performance of students</li>
          <li>Discipline</li>
          <li>Student participation in extra-curricular activities</li>
          <li>Various problems of students relating to general welfare</li>
          <li>Suggestions from parents</li>
        </ol>
        <div className="table-container">
          <table className="pta-table">
            <thead>
              <tr>
                <th>Sr. No</th>
                <th>Year</th>
                <th>No. of Parents Attended</th>
                <th>Major Issues Discussed</th>
                <th>Action Taken</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1</td>
                <td>2018-19 (15/09/2018)</td>
                <td>147</td>
                <td>Student Attendance</td>
                <td>Notice given to students</td>
              </tr>
              <tr>
                <td>2</td>
                <td>2017-18 (30/09/2017)</td>
                <td>174</td>
                <td>Internal Assessment</td>
                <td>Remedial Teaching</td>
              </tr>
              <tr>
                <td>3</td>
                <td>2018-19 (15/12/2018)</td>
                <td>190</td>
                <td>
                  <ol>
                    <li>Providing Drinking Water</li>
                    <li>Bike Stand</li>
                    <li>Separate Reading Room Facility for girls and boys</li>
                    <li>Ramp Facility</li>
                    <li>Wi-Fi Internet Facility for students</li>
                  </ol>
                </td>
                <td>
                  <ol>
                    <li>RO Drinking Water Facility was provided</li>
                    <li>Separate Bike Stand Facility for staff and students provided</li>
                    <li>Separate Reading Room Facility for girls and boys provided</li>
                    <li>Ramp facility provided</li>
                    <li>Wi-Fi Internet Facility for students provided</li>
                  </ol>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ParentTeacherAssociation;
