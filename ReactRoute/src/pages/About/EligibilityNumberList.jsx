import './EligibilityNumberList.css';
import { FaFilePdf, FaUsers, FaClipboardList } from "react-icons/fa";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const EligibilityNumberList = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const eligibilityLists = [
    { title: "Eligibility Numbers - Year 2019-20", pdf: "/pdfs/Eligibility_2019_20.pdf" },
    { title: "Eligibility Numbers - Year 2020-21", pdf: "/pdfs/Eligibility_2020_21.pdf" },
    { title: "Eligibility Numbers - Year 2021-22", pdf: "/pdfs/Eligibility_2021_22.pdf" },
    { title: "Eligibility Numbers - Year 2022-23", pdf: "/pdfs/Eligibility_2022_23.pdf" },
  ];

  return (
    <div className="eligibility-page">
      {/* HERO */}
      <section className="eligibility-hero" data-aos="fade-in">
        <div className="hero-overlay">
          <h1>Eligibility Number List</h1>
          <p>Find and download eligibility numbers for all programs and academic years.</p>
        </div>
      </section>

      {/* INTRO */}
      <section className="eligibility-intro" data-aos="fade-up">
        <h2>About the Eligibility List</h2>
        <p>
          The Eligibility Number List provides an official reference for students admitted across 
          various programs. These lists are maintained for academic transparency and easy verification. 
          Students can download the respective year’s eligibility list for their records.
        </p>
      </section>

      {/* QUICK STATS */}
      <section className="eligibility-stats">
        <div className="stat-card" data-aos="zoom-in">
          <FaUsers className="stat-icon" />
          <h3>2000+</h3>
          <p>Students Registered</p>
        </div>
        <div className="stat-card" data-aos="zoom-in" data-aos-delay="100">
          <FaClipboardList className="stat-icon" />
          <h3>10+</h3>
          <p>Programs Covered</p>
        </div>
        <div className="stat-card" data-aos="zoom-in" data-aos-delay="200">
          <FaFilePdf className="stat-icon" />
          <h3>4+</h3>
          <p>Yearly Lists</p>
        </div>
      </section>

      {/* ELIGIBILITY LISTS */}
      <section className="eligibility-list" data-aos="fade-up">
        <h2>Download Eligibility Lists</h2>
        <div className="eligibility-grid">
          {eligibilityLists.map((item, index) => (
            <a
              key={index}
              href={item.pdf}
              target="_blank"
              rel="noopener noreferrer"
              className="eligibility-card"
              data-aos="flip-up"
              data-aos-delay={index * 100}
            >
              <FaFilePdf className="eligibility-icon" />
              <p>{item.title}</p>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
};

export default EligibilityNumberList;
