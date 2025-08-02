// HealthCommittee.js
import React from "react";
import "./Canteen.css";
import PhotoGallery from "../Components/PhotoGallery";

export default function HealthCommittee() {
  const committeeMembers = [
    { sr: 1, name: "Dr.D.D.Patil", designation: "Principal", contact: "9420638003" },
    { sr: 2, name: "Mr.P.M.Gaikwad", designation: "Coordinator", contact: "9922435893" },
    { sr: 3, name: "Mr.G.A.Thorat", designation: "Co-Coordinator", contact: "9960026852" },
    { sr: 4, name: "Mr.N.D.Dighe", designation: "Member", contact: "7350506950" },
    { sr: 5, name: "Mr.H.Y.Dhage", designation: "Member", contact: "9172627906" },
    { sr: 6, name: "Mr. S.B. Varpe", designation: "Member", contact: "8698011681" },
    { sr: 7, name: "Miss.N.A.Tamboli", designation: "Member", contact: "9372759906" }
  ];

  const medicalOfficers = [
    { sr: 1, name: "Dr. N.S. Shaikh", designation: "Medical Officer", contact: "9822965316" },
    { sr: 2, name: "Dr. Raj. Mhaske", designation: "Chief Medical Officer", contact: "9822520068" }
  ];

  const healthActivities = [
    { sr: 1, date: "14/03/2020", subject: "Corona : COVID19", guest: "Dr.Kacheriya & Dr.Gholap" },
    { sr: 2, date: "03/09/2019", subject: "Young Women’s Health", guest: "Dr.Jayashree Thorat" },
    { sr: 3, date: "25/09/2019", subject: "Health and Life", guest: "Dr.Vishal Tamhane" },
    { sr: 4, date: "24/09/2018", subject: "Swine flu", guest: "Dr.Vikas Pachore" },
    { sr: 5, date: "24/09/2018", subject: "Polycystic Ovary Syndrome", guest: "Dr.Vishakhsa Pachore" },
    { sr: 6, date: "22/09/2017", subject: "Stomach and intestinal disorders", guest: "Dr.Pratik Wani" },
    { sr: 7, date: "22/09/2017", subject: "Health - Problems & Solutions", guest: "Dr.Shradha Wani" },
    { sr: 8, date: "28/09/2016", subject: "Women’s Disease and Remedies", guest: "Dr.Archana Mali" },
    { sr: 9, date: "29/09/2016", subject: "Epidemics Disease and Remedies", guest: "Dr.Abhijeet Pachore" },
    { sr: 10, date: "04/10/2015", subject: "Women’s Health", guest: "Dr.Bhavana Dighe" },
    { sr: 11, date: "01/10/2014", subject: "Women’s Health", guest: "Dr.Bhavana Dighe" }
  ];

  return (
    <div className="committee-container">
      <h2 className="committee-title">About Counseling and Health Check up Committee</h2>
      <hr className="underline" />

      {/* Committee Description */}
      <div className="card-section">
        <h4 className="card-heading">Counseling and Health Check up Committee</h4>
        <div className="card-body">
          <p>
            Counselling and Health Check-up Committee is formed to promote physical, mental & social well-being
            of the students of the college. Health Check up of every first year (after XII th std) and hostel
            students seeking admission college is compulsory.
          </p>
          <br />
          <p>
            This is for the benefit of the students as unidentified disease/s which they are not aware of can be
            detected at the time of the check-up and the treatment can be taken at appropriate time.
          </p>
          <br />  
          <p>
            The students are advised to correct the illnesses detected at the time of health check-up. The college
            should also organize health education activities with the help of the Medical Officer.
          </p>
        </div>
      </div>

      {/* Committee Members */}
      <div className="card-section">
        <h4 className="card-heading">Committee Members</h4>
        <div className="table-container">
          <table className="committee-table">
            <thead>
              <tr>
                <th>Sr. No.</th>
                <th>Name of the Member</th>
                <th>Designation</th>
                <th>Contact</th>
              </tr>
            </thead>
            <tbody>
              {committeeMembers.map((member) => (
                <tr key={member.sr}>
                  <td>{member.sr}</td>
                  <td>{member.name}</td>
                  <td>{member.designation}</td>
                  <td>{member.contact}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Medical Officers */}
      <div className="card-section">
        <h4 className="card-heading">Medical Officer</h4>
        <div className="table-container">
          <table className="committee-table">
            <thead>
              <tr>
                <th>Sr. No.</th>
                <th>Name of the Member</th>
                <th>Designation</th>
                <th>Contact</th>
              </tr>
            </thead>
            <tbody>
              {medicalOfficers.map((officer) => (
                <tr key={officer.sr}>
                  <td>{officer.sr}</td>
                  <td>{officer.name}</td>
                  <td>{officer.designation}</td>
                  <td>{officer.contact}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Health Checkup Timing */}
      <div className="card-section">
        <h4 className="card-heading">Health Checkup Timing for Students</h4>
        <div className="card-body" style={{display:"flex",alignItems:"center"}}>
          <p><strong>Day:</strong> Monday & Thursday</p>
          <p><strong>Time:</strong> 10.00 am to 12.00 pm</p>
          <p><strong>Venue:</strong> Building No.04, Ground Floor, Room No.41</p>
        </div>
      </div>

      {/* Health Education Activities */}
      <div className="card-section">
        <h4 className="card-heading">Health Education Activities</h4>
        <div className="table-container">
          <table className="committee-table">
            <thead>
              <tr>
                <th>Sr. No.</th>
                <th>Date</th>
                <th>Subject of Lecture/Seminar</th>
                <th>Guest Name</th>
              </tr>
            </thead>
            <tbody>
              {healthActivities.map((activity) => (
                <tr key={activity.sr}>
                  <td>{activity.sr}</td>
                  <td>{activity.date}</td>
                  <td>{activity.subject}</td>
                  <td>{activity.guest}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Photo Gallery */}
      <div className="card-section">
        <h4 className="card-heading">Photo Gallery: Health Committee Activities</h4>
        <div className="gallery-grid">
          <PhotoGallery />
        </div>
      </div>
    </div>
  );
}
