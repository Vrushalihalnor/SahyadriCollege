import React, { useState } from "react";
import styles from "./Committees.module.css";
import data from "./commitees.json";

const IQAC = () => {
  // ✅ Get IQAC committee info from JSON
  const iqacCommittee = data.committees.find(
    (committee) => committee.name === "IQAC"
  );

  // ✅ Get all members (can be filtered later)
  const members = data.members || [];

  // State for active card highlight
  const [activeCard, setActiveCard] = useState(null);

  // State for selected subcommittee
  const [selectedSubcommittee, setSelectedSubcommittee] = useState(null);

  // Toggle card selection
  const handleCardClick = (index) => {
    setActiveCard(index === activeCard ? null : index);
  };

  // Toggle subcommittee selection
  const handleSubcommitteeClick = (sub) => {
    setSelectedSubcommittee(sub === selectedSubcommittee ? null : sub);
  };

  // Filter members if a subcommittee is selected
  const displayedMembers = selectedSubcommittee
    ? members.filter((mem) => mem.subcommittee === selectedSubcommittee)
    : members;

  return (
    <div className={styles.layoutContainer}>
      {/* ✅ Subcommittee horizontal bar */}
      {iqacCommittee?.subcommittees?.length > 0 && (
        <div className={styles.subcommitteeBar}>
          {iqacCommittee.subcommittees.map((sub, i) => (
            <div
              key={i}
              className={`${styles.subcommitteeChip} ${
                selectedSubcommittee === sub ? styles.active : ""
              }`}
              onClick={() => handleSubcommitteeClick(sub)}
            >
              {sub}
            </div>
          ))}
        </div>
      )}

      {/* ✅ Member Cards */}
      <div className={styles.membersList}>
        {displayedMembers.length > 0 ? (
          displayedMembers.map((mem, idx) => (
            <div
              key={idx}
              className={`${styles.memberCard} ${
                activeCard === idx ? styles.active : ""
              }`}
              onClick={() => handleCardClick(idx)}
            >
              <div className={styles.memberPhoto}>
                <img src={mem.photo} alt={mem.name} />
              </div>
              <div className={styles.memberInfo}>
                <h3 className={styles.memberName}>{mem.name}</h3>
                <p className={styles.designation}>{mem.designation}</p>
                <p>
                  <span className={styles.iconGreen}>📞</span> {mem.phone}
                </p>
                <p>
                  <span className={styles.icon}>📍</span> {mem.address}
                </p>
                <p>
                  <span className={styles.icon}>✉️</span> {mem.email}
                </p>
              </div>
              <div className={styles.bottomLine}></div>
            </div>
          ))
        ) : (
          <p style={{ textAlign: "center", width: "100%" }}>
            No members found for this subcommittee.
          </p>
        )}
      </div>
    </div>
  );
};

export default IQAC;
