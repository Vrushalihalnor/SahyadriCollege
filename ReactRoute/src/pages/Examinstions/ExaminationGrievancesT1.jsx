import React from 'react'

function ExaminationGrievancesT1 (){
    const facultyData = [
  {
    id: 1,
    name: "Prin. Dr. D.D. Patil",
    mobile: "9420638003",
    email: "dinanath.patil@gmail.com",
    designation: "Principal"
  },
  {
    id: 2,
    name: "Dr. S.S. Borhade",
    mobile: "9960872151",
    email: "borhadeshobha@gmail.com",
    designation: "CEO"
  },
  {
    id: 3,
    name: "Dr. V.B. Bairagi",
    mobile: "7972340144",
    email: "vijaybairagi50@gmail.com",
    designation: "Member"
  },
  {
    id: 4,
    name: "Dr. T.B Rajdev",
    mobile: "9423461885",
    email: "tbrajdeo@gmail.com",
    designation: "Member"
  },
  {
    id: 5,
    name: "Dr. M.M Sakalkale",
    mobile: "9011035894",
    email: "milindsakalkale68@gmail.com",
    designation: "Member"
  },
  {
    id: 6,
    name: "Mr. J.D. Dere",
    mobile: "9850208149",
    email: "jayramdere@gmail.com",
    designation: "Member"
  },
  {
    id: 7,
    name: "Mr. G.A Thorat",
    mobile: "9960026852",
    email: "thoratganesh45@yahoo.com",
    designation: "Member"
  },
  {
    id: 8,
    name: "Mr. R.C. Kadlag",
    mobile: "9021405151",
    email: "rajkadlag51@gmail.com",
    designation: "Member"
  },
  {
    id: 9,
    name: "Mr. P.R Kashid",
    mobile: "9860334519",
    email: "prashantkashid@gmail.com",
    designation: "Member"
  }
];

  return (
    <div className="table-container">
      <h2>Faculty Committee</h2>
      <table className="faculty-table">
        <thead>
          <tr>
            <th>Sr. No</th>
            <th>Name of the Faculty</th>
            <th>Mobile No</th>
            <th>E-mail</th>
            <th>Designation</th>
          </tr>
        </thead>
        <tbody>
          {facultyData.map((member, index) => (
            <tr key={member.id}>
              <td>{index + 1}</td>
              <td>{member.name}</td>
              <td>{member.mobile}</td>
              <td>{member.email}</td>
              <td>{member.designation}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default ExaminationGrievancesT1
