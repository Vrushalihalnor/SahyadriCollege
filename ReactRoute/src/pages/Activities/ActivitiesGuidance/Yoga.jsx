import React from "react";
import "./Yoga.css";

export default function Yoga() {
  const committeeMembers = [
    { name: "Mr. A", image: "/images/member1.jpg" },
    { name: "Mr. B", image: "/images/member2.jpg" },
    { name: "Ms. C", image: "/images/member3.jpg" },
    { name: "Mr. D", image: "/images/member4.jpg" },
  ];

  return (
    <div className="yoga-container">
      <h2 className="yoga-title">Yoga</h2>
      <hr className="yoga-underline" />

      {/* About Yoga */}
      <div className="yoga-card">
        <h3 className="yoga-heading">About Yoga</h3>
        <p>
          The term "Yoga" comes from a Sanskrit word meaning "union." Yoga combines physical exercises,
          mental meditation, and breathing techniques to strengthen the muscles and relieve stress. Yoga
          originated in ancient India and is considered one of the longest surviving philosophical systems
          in the world. Some scholars have estimated that yoga is as old as 5,000 years.
        </p>
        <p>
          Yoga means "union," from the Sanskrit root "yuj," to unite. It refers to the union of the
          individual self with the universal consciousness. Yoga helps maintain the delicate balance
          between physical health, mental clarity, and spiritual growth.
        </p>
        <p>
          A typical hatha yoga routine consists of a sequence of physical postures, called asanas, and
          the sequence is designed to work all parts of the body, with particular emphasis on making the
          spine supple and healthy. Practicing regularly can improve flexibility, strength, circulation,
          and reduce stress.
        </p>
      </div>

      {/* Importance of Yoga */}
      <div className="yoga-card">
        <h3 className="yoga-heading">Importance of yoga</h3>
        <ul>
          <li><strong>Physical</strong>
            <ul>
              <li>Improved body flexibility and balance</li>
              <li>Improved cardiovascular endurance (stronger heart)</li>
              <li>Improved digestion</li>
              <li>Improved abdominal strength</li>
              <li>Enhanced overall muscular strength</li>
              <li>Relaxation of muscular strains</li>
              <li>Weight control</li>
              <li>Increased energy levels</li>
              <li>Enhanced immune system</li>
            </ul>
          </li>
          <li><strong>Mental</strong>
            <ul>
              <li>Relief of stress resulting from the control of emotions</li>
              <li>Prevention and relief from stress-related disorders</li>
              <li>Intellectual enhancement, leading to improved decision-making skills</li>
            </ul>
          </li>
          <li><strong>Spiritual</strong>
            <ul>
              <li>Life with meaning, purpose, and direction</li>
              <li>Inner peace</li>
              <li>Contentment</li>
            </ul>
          </li>
        </ul>
        <p><strong>Yama</strong>: ethics for successful living in society</p>
        <p><strong>Niyama</strong>: techniques for managing and purifying self</p>
        <p><strong>Asanas</strong>: posture techniques for physical and mental balance</p>
        <p><strong>Pranayama</strong>: breathing techniques for physical and mental balance</p>
        <p><strong>Pratyahara</strong>: techniques for detaching the mind from the senses</p>
        <p><strong>Dharana</strong>: concentration techniques</p>
        <p><strong>Dhyana</strong>: meditation techniques</p>
        <p><strong>Samadhi</strong>: advanced meditation leading to universal consciousness</p>
      </div>

      {/* Yoga Activities Placeholder */}
      <div className="yoga-card">
        <h3 className="yoga-heading">Yoga Activities</h3>
        <p>Coming soon...</p>
      </div>

      {/* Committee Members */}
      <div className="committee-section">
        <h3 className="committee-title">Committee Member</h3>
        <div className="committee-grid">
          {committeeMembers.map((member, index) => (
            <div className="committee-card" key={index}>
              <img src="./public/vite.svg" alt={member.name} />
              <p className="committee-name">{member.name}</p>
              {/* <p className="committee-caption">{member.name}</p> */}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
