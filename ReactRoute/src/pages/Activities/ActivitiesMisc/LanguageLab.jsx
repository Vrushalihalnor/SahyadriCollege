import React from "react";
import "./LanguageLab.css";

export default function LanguageLab() {
  return (
    <div className="dll-container">
      <h2 className="dll-title">Digital language Lab</h2>

      {/* About Language Lab */}
      <div className="dll-section">
        <div className="dll-header">About Language Lab</div>
        <p>
          Department of English conducts "A Course in Developing Communicative Skills". The department has a well-furnished Digital Language Laboratory having ten computers installed with language lab software by Rynat Technologies for 1:15 computer. The software provides following modules:
        </p>
        <ol>
          <li>Live Lab</li>
          <li>Assign Assignment</li>
          <li>Create Lessons</li>
          <li>Assignment Evaluation</li>
          <li>Text Chat</li>
          <li>Audio Chat</li>
          <li>Video Chat</li>
          <li>View Student Scheme</li>
          <li>Dictionary</li>
          <li>Pronunciation</li>
        </ol>
      </div>

      {/* Objectives */}
      <div className="dll-section">
        <div className="dll-header">Objectives:-</div>
        <ul>
          <li>To Develop communicative competence</li>
          <li>To Improve active vocabulary</li>
          <li>To Improve Pronunciation skills & Listening skills</li>
        </ul>
      </div>

      {/* Academic Year 2019-20 */}
      <div className="dll-section">
        <div className="dll-header">Academic Year: 2019-20</div>
        <table className="dll-table">
          <thead>
            <tr>
              <th>Sr. No.</th>
              <th>Batch No.</th>
              <th>Class</th>
              <th>No. of Participants</th>
              <th>From</th>
              <th>To</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1</td>
              <td>Batch-I</td>
              <td>FYBA</td>
              <td>10</td>
              <td>09/09/2019</td>
              <td>25/09/2019</td>
            </tr>
            <tr>
              <td>2</td>
              <td>Batch-II</td>
              <td>SYBA</td>
              <td>10</td>
              <td>06/12/2019</td>
              <td>27/12/2019</td>
            </tr>
            <tr>
              <td>3</td>
              <td>Batch-III</td>
              <td>TYBA</td>
              <td>10</td>
              <td>01/01/2020</td>
              <td>17/01/2020</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Academic Year 2018-19 */}
      <div className="dll-section">
        <div className="dll-header">Academic Year: 2018-19</div>
        <table className="dll-table">
          <thead>
            <tr>
              <th>Sr. No.</th>
              <th>Batch No.</th>
              <th>Class</th>
              <th>No. of Participants</th>
              <th>From</th>
              <th>To</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1</td>
              <td>Batch-I</td>
              <td>FYBA</td>
              <td>10</td>
              <td>02/01/2019</td>
              <td>19/01/2019</td>
            </tr>
            <tr>
              <td>2</td>
              <td>Batch-II</td>
              <td>FYBCOM</td>
              <td>10</td>
              <td>10/12/2018</td>
              <td>26/12/2018</td>
            </tr>
            <tr>
              <td>3</td>
              <td>Batch-III</td>
              <td>SYBA</td>
              <td>10</td>
              <td>02/01/2019</td>
              <td>18/01/2019</td>
            </tr>
            <tr>
              <td>4</td>
              <td>Batch-IV</td>
              <td>TYBA</td>
              <td>10</td>
              <td>03/01/2019</td>
              <td>18/01/2019</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Learning Outcomes */}
      <div className="dll-section">
        <div className="dll-header">Learning Outcomes:-</div>
        <ul>
          <li>Development in communicative competence</li>
          <li>Improvement in active vocabulary</li>
          <li>Improvement in Pronunciation skills & Listening skills</li>
          <li>Acquisition of soft skills and interview skills</li>
        </ul>
      </div>
    </div>
  );
}
