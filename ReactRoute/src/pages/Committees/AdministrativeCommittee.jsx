import React, { useState, useEffect } from "react";
import styles from "./Committees.module.css";
import data from "./commitees.json";

const AdministrativeCommittee = () => {
  const adminCommittee = data.committees.find(
    (committee) => committee.name === "Administrative"
  );
  const members = data.members || [];

  const [activeCard, setActiveCard] = useState(null);
  const [selectedSubcommittee, setSelectedSubcommittee] = useState(null);

  // On load: select first subcommittee and open first member
  useEffect(() => {
    if (adminCommittee?.subcommittees?.length > 0) {
      const firstSub = adminCommittee.subcommittees[0];
      setSelectedSubcommittee(firstSub);

      const firstMemberIndex = members.findIndex(
        (mem) => mem.subcommittee === firstSub
      );
      if (firstMemberIndex !== -1) {
        setActiveCard(firstMemberIndex); // Auto-open first member
      }
    }
  }, [adminCommittee, members]);

  const handleCardClick = (index) => {
    setActiveCard(index === activeCard ? null : index);
  };

  const handleSubcommitteeClick = (sub) => {
    setSelectedSubcommittee(sub);
    const firstMemberIndex = members.findIndex(
      (mem) => mem.subcommittee === sub
    );
    if (firstMemberIndex !== -1) {
      setActiveCard(firstMemberIndex); // Auto-open first member of clicked subcommittee
    } else {
      setActiveCard(null);
    }
  };

  const displayedMembers = selectedSubcommittee
    ? members.filter((mem) => mem.subcommittee === selectedSubcommittee)
    : members;

  return (
    <div className={styles.layoutContainer}>
      {/* Subcommittee horizontal bar */}
      {adminCommittee?.subcommittees?.length > 0 && (
        <div className={styles.subcommitteeBar}>
          {adminCommittee.subcommittees.map((sub, i) => (
            <div
              key={i}
              className={`${styles.subcommitteeChip} ${
                selectedSubcommittee === sub ? styles.subcommitteeChipActive : ""
              }`}
              onClick={() => handleSubcommitteeClick(sub)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  handleSubcommitteeClick(sub);
                }
              }}
            >
              {sub}
            </div>
          ))}
        </div>
      )}

      {/* Member Cards */}
      <div className={styles.membersList}>
        {displayedMembers.length > 0 ? (
          displayedMembers.map((mem, idx) => {
            const realIndex = members.indexOf(mem);
            return (
              <div
                key={idx}
                className={`${styles.memberCard} ${
                  activeCard === realIndex ? styles.memberCardActive : ""
                }`}
                onClick={() => handleCardClick(realIndex)}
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
            );
          })
        ) : (
          <p style={{ textAlign: "center", width: "100%" }}>
            No members found for this subcommittee.
          </p>
        )}
      </div>
    </div>
  );
};

export default AdministrativeCommittee;
