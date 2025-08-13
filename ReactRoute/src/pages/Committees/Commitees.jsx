import React, { useState } from 'react';
import './Committees.module.css';
import data from './commitees.json';

const CommitteesAndMembers = () => {
  const committees = data.committees;
  const members = data.members;

  const [activeCard, setActiveCard] = useState(null);
  const [selectedCommittee, setSelectedCommittee] = useState(null);
  const [selectedSubcommittee, setSelectedSubcommittee] = useState(null);

  const handleCardClick = (index) => {
    setActiveCard(index === activeCard ? null : index);
  };

  const handleCommitteeClick = (committee) => {
    setSelectedCommittee(committee);
    setSelectedSubcommittee(null);
  };

  const handleSubcommitteeClick = (sub) => {
    setSelectedSubcommittee(sub === selectedSubcommittee ? null : sub);
  };

  const displayedMembers = selectedSubcommittee
    ? members.filter(mem => mem.subcommittee === selectedSubcommittee)
    : members;

  return (
    <div className="layout-container">
      {/* RIGHT: Committees Sidebar */}
      <div className="right-sidebar">
        <div className="title">Committees</div>
        <div className="committee-slider">
          {committees.map((committee, index) => (
            <div
              key={index}
              className={`committee-item ${selectedCommittee?.name === committee.name ? 'active' : ''}`}
              onClick={() => handleCommitteeClick(committee)}
            >
              {committee.name}
            </div>
          ))}
        </div>
      </div>

      {/* LEFT: Members Section */}
      <div className="card-container">
        {/* Subcommittee horizontal bar */}
        {selectedCommittee && (
          <div className="subcommittee-bar">
            {selectedCommittee.subcommittees.map((sub, i) => (
              <div
                key={i}
                className={`subcommittee-chip ${selectedSubcommittee === sub ? 'active' : ''}`}
                onClick={() => handleSubcommitteeClick(sub)}
              >
                {sub}
              </div>
            ))}
          </div>
        )}

        {/* Member Cards Grid */}
        <div className="members-list">
          {displayedMembers.length > 0 ? (
            displayedMembers.map((mem, idx) => (
              <div
                key={idx}
                className={`member-card ${activeCard === idx ? 'active' : ''}`}
                onClick={() => handleCardClick(idx)}
              >
                <div className="member-photo">
                  <img src={mem.photo} alt={mem.name} />
                </div>
                <div className="member-info">
                  <h3 className="member-name">{mem.name}</h3>
                  <p className="designation">{mem.designation}</p>
                  <p>
                    <span className="icon-green">
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="#3B8C47" viewBox="0 0 24 24">
                        <path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2a1.003 1.003 0 011.11-.21c1.21.49 2.53.76 3.88.76a1 1 0 011 1V20a1 1 0 01-1 1C10.07 21 3 13.93 3 5a1 1 0 011-1h3.5a1 1 0 011 1c0 1.35.27 2.67.76 3.88a1.003 1.003 0 01-.21 1.11l-2.43 2.8z"/>
                      </svg>
                    </span> {mem.phone}
                  </p>
                  <p>
                    <span className="icon">
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="#3B8C47" viewBox="0 0 24 24">
                        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5S10.62 6.5 12 6.5s2.5 1.12 2.5 2.5S13.38 11.5 12 11.5z"/>
                      </svg>
                    </span>{mem.address}
                  </p>
                  <p>
                    <span className="icon">
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="#3B8C47" viewBox="0 0 24 24">
                        <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 2v.01L12 13 4 6.01V6h16zM4 18V8l8 5 8-5v10H4z"/>
                      </svg>
                    </span>{mem.email}
                  </p>
                </div>
                <div className="bottom-line"></div>
              </div>
            ))
          ) : (
            <p style={{ textAlign: "center", width: "100%" }}>No members found for this subcommittee.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default CommitteesAndMembers;
