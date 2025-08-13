import React from "react";
import CommitteeData from "./CommitteeData";
import styles from "./NaacIqac.module.css";

function NaacIqac() {
  return (
    <section className={styles.committeeSection}>
      <h3 className={styles.committeeTitle}>Committee Members</h3>
      <div className={styles.committeeCard}>
        <table className={styles.committeeTable}>
          <thead>
            <tr>
              <th>Sr. No.</th>
              <th>Photo</th>
              <th>Name of the Member</th>
              <th>Designation</th>
              <th>Contact</th>
            </tr>
          </thead>
          <tbody>
            {CommitteeData.map((member, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>
                  <img
                    src={member.photo}
                    alt={member.name}
                    className={styles.memberPhoto}
                  />
                </td>
                <td>{member.name}</td>
                <td>{member.designation}</td>
                <td>{member.contact}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default NaacIqac;
