import React from "react";
import "./RemedialCommittee.css";

export default function RemedialCommittee() {
  const committeeMembers = [
    {
      name: "Mr. S.B.Surve.",
      image: "/images/sb-surve.jpg", // replace with your actual path
    },
    {
      name: "Mr. Vikas Gunjal.",
      image: "/images/vikas-gunjal.jpg",
    },
    {
      name: "Miss. N. A. Tamboli.",
      image: "/images/na-tamboli.jpg",
    },
    {
      name: "Mr. Navnath Nagare",
      image: "/images/navnath-nagare.jpg",
    },
  ];

  return (
    <div className="remedial-container">
      <h2 className="remedial-title">Remedial</h2>
      <hr className="remedial-underline" />
      <div className="remedial-construction-card">
        <img
          src="../public/Remedial.jpg" // replace with actual path
          alt="Under Construction"
          className="remedial-construction-img"
        />
      </div>

      <div className="committee-section">
        <h3 className="committee-title">Committee Member</h3>
        <div className="committee-grid">
          {committeeMembers.map((member, index) => (
            <div className="committee-card" key={index}>
              <img src="../public/vite.svg" alt={member.name} />
              <p className="committee-name">{member.name}</p>
              {/* <p className="committee-caption">{member.name}</p> */}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
