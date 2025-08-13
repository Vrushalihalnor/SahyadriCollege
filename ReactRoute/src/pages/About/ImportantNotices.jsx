import './ImportantNotices.css';
import { FaFilePdf, FaBell, FaUniversity } from "react-icons/fa";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const ImportantNotices = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const collegeNotices = [
    { title: "College Notice - Admission Guidelines 2023", pdf: "/pdfs/College_Notice_Admission_2023.pdf" },
    { title: "College Circular - Exam Schedule 2023", pdf: "/pdfs/College_Circular_Exam_2023.pdf" },
    { title: "Holiday Announcement - Independence Day", pdf: "/pdfs/College_Holiday_Notice.pdf" },
  ];

  const universityNotices = [
    { title: "SPPU Circular - Exam Reforms 2023", pdf: "/pdfs/SPPU_Circular_ExamReforms.pdf" },
    { title: "SPPU Important Dates - Winter Exams", pdf: "/pdfs/SPPU_ImportantDates.pdf" },
    { title: "SPPU Admission Circular 2023-24", pdf: "/pdfs/SPPU_Admission_Circular.pdf" },
  ];

  return (
    <div className="notices-page">
      {/* HERO */}
      <section className="notices-hero" data-aos="fade-in">
        <div className="hero-overlay">
          <h1>Important Notices & Circulars</h1>
          <p>Stay updated with the latest announcements from the College & University.</p>
        </div>
      </section>

      {/* INTRO */}
      <section className="notices-intro" data-aos="fade-up">
        <h2>Why Check Notices Regularly?</h2>
        <p>
          Our notice board provides crucial updates regarding admissions, examinations, academic 
          schedules, and other important information. Both college-specific and university-wide 
          circulars are published here for your convenience.
        </p>
      </section>

      {/* COLLEGE NOTICES */}
      <section className="notice-section" data-aos="fade-up">
        <h2><FaBell className="section-icon" /> College Important Notices</h2>
        <div className="notice-grid">
          {collegeNotices.map((item, index) => (
            <a
              key={index}
              href={item.pdf}
              target="_blank"
              rel="noopener noreferrer"
              className="notice-card"
              data-aos="flip-up"
              data-aos-delay={index * 100}
            >
              <FaFilePdf className="notice-icon" />
              <p>{item.title}</p>
            </a>
          ))}
        </div>
      </section>

      {/* UNIVERSITY NOTICES */}
      <section className="notice-section" data-aos="fade-up">
        <h2><FaUniversity className="section-icon" /> University Important Notices & Circulars</h2>
        <div className="notice-grid">
          {universityNotices.map((item, index) => (
            <a
              key={index}
              href={item.pdf}
              target="_blank"
              rel="noopener noreferrer"
              className="notice-card"
              data-aos="flip-up"
              data-aos-delay={index * 100}
            >
              <FaFilePdf className="notice-icon" />
              <p>{item.title}</p>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
};

export default ImportantNotices;
