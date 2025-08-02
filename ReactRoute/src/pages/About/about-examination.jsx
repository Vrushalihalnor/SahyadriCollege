import './AboutExamination.css';
import { FaRegCalendarAlt, FaClipboardList, FaUsersCog, FaLaptopCode, FaCheckCircle } from "react-icons/fa";
import { useState } from "react";

const ExaminationProfile = () => {
  const [lightbox, setLightbox] = useState(null);

  const galleryImages = [
    "../src/assets/imgi_10_default.jpg",
    "../src/assets/imgi_4_default.jpg",
    "../src/assets/imgi_9_default (1).jpg",
    "../src/assets/imgi_9_default (1).jpg",
    "../src/assets/imgi_8_default (1).jpg",
    "../src/assets/campus.jpg"
  ];

  return (
    <div className="exam-page">
      {/* HERO */}
      <section className="exam-hero">
        <div className="hero-overlay">
          <h1>Examination Cell</h1>
          <p>Streamlining examinations with efficiency, transparency & technology.</p>
        </div>
      </section>

      {/* QUICK INFO */}
      <section className="exam-quickinfo">
        <div className="info-card">
          <FaClipboardList className="info-icon"/>
          <h3>Planning & Coordination</h3>
          <p>Managing internal and university examinations with structured planning.</p>
        </div>
        <div className="info-card">
          <FaRegCalendarAlt className="info-icon"/>
          <h3>Scheduling</h3>
          <p>Dedicated timetables for UG, PG, and professional courses every academic year.</p>
        </div>
        <div className="info-card">
          <FaUsersCog className="info-icon"/>
          <h3>Supervision</h3>
          <p>Appointment of supervisors, paper setters & invigilators ensuring integrity.</p>
        </div>
        <div className="info-card">
          <FaLaptopCode className="info-icon"/>
          <h3>Technology</h3>
          <p>Barcode-enabled papers & secure online question delivery system.</p>
        </div>
      </section>

      {/* ABOUT */}
      <section className="exam-about">
        <h2>About the Examination Cell</h2>
        <p>
          Established to ensure seamless conduct of both University and college-level examinations, 
          our Examination Cell coordinates all internal assessments, term-end examinations, and university 
          exams under the directives of the Board of Examinations, Savitribai Phule Pune University. 
          We emphasize timely scheduling, proper evaluation, and transparent result processing.
        </p>
      </section>

      {/* PROCESS TIMELINE */}
      <section className="exam-timeline">
        <h2>Our Examination Process</h2>
        <div className="timeline">
          <div className="timeline-step">
            <FaCheckCircle className="timeline-icon"/>
            <h4>Step 1: Registration</h4>
            <p>Students register online for their chosen courses/exams.</p>
          </div>
          <div className="timeline-step">
            <FaCheckCircle className="timeline-icon"/>
            <h4>Step 2: Scheduling</h4>
            <p>Timetables are prepared for all departments and courses.</p>
          </div>
          <div className="timeline-step">
            <FaCheckCircle className="timeline-icon"/>
            <h4>Step 3: Exam Conduct</h4>
            <p>Examinations are conducted with proper supervision & security.</p>
          </div>
          <div className="timeline-step">
            <FaCheckCircle className="timeline-icon"/>
            <h4>Step 4: Evaluation</h4>
            <p>Answer scripts are assessed by qualified faculty promptly.</p>
          </div>
          <div className="timeline-step">
            <FaCheckCircle className="timeline-icon"/>
            <h4>Step 5: Results</h4>
            <p>Results are processed and declared within stipulated timelines.</p>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="exam-gallery">
        <h2>Examination Cell Gallery</h2>
        <div className="gallery-grid">
          {galleryImages.map((img, index) => (
            <img 
              key={index} 
              src={img} 
              alt={`Gallery ${index + 1}`} 
              onClick={() => setLightbox(img)}
            />
          ))}
        </div>
      </section>

      {/* LIGHTBOX */}
      {lightbox && (
        <div className="lightbox" onClick={() => setLightbox(null)}>
          <img src={lightbox} alt="Enlarged view" />
        </div>
      )}
    </div>
  );
};

export default ExaminationProfile;
