import './Rankers.css';
import { FaMedal, FaUsers, FaAward } from "react-icons/fa";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const Toppers = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const toppers = [
    { title: "College Toppers of Year 2019-20", pdf: "/pdfs/College_Toppers_2019_20.pdf" },
    { title: "College Toppers of Year 2020-21", pdf: "/pdfs/College_Toppers_2020_21.pdf" },
    { title: "College Toppers of Year 2021-22", pdf: "/pdfs/College_Toppers_2021_22.pdf" },
    { title: "College Toppers of Year 2022-23", pdf: "/pdfs/College_Toppers_2022_23.pdf" },
  ];

  return (
    <div className="toppers-page">
      {/* HERO */}
      <section className="toppers-hero" data-aos="fade-in">
        <div className="hero-overlay">
          <h1>College Toppers</h1>
          <p>Celebrating academic excellence across all programs.</p>
        </div>
      </section>

      {/* INTRO */}
      <section className="toppers-intro" data-aos="fade-up">
        <h2>Why We Celebrate Our Toppers</h2>
        <p>
          Recognizing and celebrating the hard work of our students is an integral part of our institution. 
          Each year, we proudly honor those who have excelled academically, showcasing their dedication, 
          consistency, and passion for learning. These toppers inspire their peers and set benchmarks for future students.
        </p>
      </section>

      {/* QUICK STATS */}
      <section className="toppers-stats">
        <div className="stat-card" data-aos="zoom-in">
          <FaMedal className="stat-icon" />
          <h3>50+</h3>
          <p>Toppers Every Year</p>
        </div>
        <div className="stat-card" data-aos="zoom-in" data-aos-delay="100">
          <FaUsers className="stat-icon" />
          <h3>10+</h3>
          <p>Programs Represented</p>
        </div>
        <div className="stat-card" data-aos="zoom-in" data-aos-delay="200">
          <FaAward className="stat-icon" />
          <h3>100+</h3>
          <p>Academic Awards</p>
        </div>
      </section>

      {/* TOPPERS LIST */}
      <section className="toppers-list" data-aos="fade-up">
        <h2>Download Toppers List</h2>
        <div className="toppers-grid">
          {toppers.map((item, index) => (
            <a
              key={index}
              href={item.pdf}
              target="_blank"
              rel="noopener noreferrer"
              className="topper-card"
              data-aos="flip-up"
              data-aos-delay={index * 100}
            >
              <FaMedal className="topper-icon" />
              <p>{item.title}</p>
            </a>
          ))}
        </div>
      </section>

      {/* HIGHLIGHT */}
      <section className="toppers-highlight" data-aos="fade-in">
        <blockquote>
          "Excellence is not a skill, it is an attitude. Our toppers embody this spirit of dedication and growth."
        </blockquote>
      </section>
    </div>
  );
};

export default Toppers;
