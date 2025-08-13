import React, { useEffect } from "react";
import "./Inspiration.css";
import AOS from "aos";
import "aos/dist/aos.css";
import heroBg from "./assets/mit-campus.jpg";
import inspirationImg from "./assets/Wagh_Sir.jpg";

export default function Inspirations() {
  useEffect(() => {
    AOS.init({ duration: 1200 });
  }, []);

  const timeline = [
    { year: "1920", event: "Birth of Sahakar Maharshi Bhausaheb Santuji Thorat in Sangamner." },
    { year: "1950", event: "Started social reform movements to uplift rural communities." },
    { year: "1970", event: "Led several educational initiatives for underprivileged students." },
    { year: "1990", event: "Foundation of the Sahakar Maharshi Bhausaheb Thorat College of Arts, Science & Commerce." },
    { year: "2000+", event: "Continued as an inspiration for thousands of students & educators." },
  ];

  const quotes = [
    { text: "Education is the key to transforming society.", author: "Sahakar Maharshi Bhausaheb Thorat" },
    { text: "Empowerment comes through knowledge and opportunity.", author: "Sahakar Maharshi Bhausaheb Thorat" },
  ];

  return (
    <div>
      {/* HERO SECTION */}
      <section className="inspiration-hero" style={{ backgroundImage: `url(${heroBg})` }}>
        <div className="inspiration-overlay">
          <h1 data-aos="fade-up">Our Inspiration</h1>
          <p data-aos="fade-up" data-aos-delay="200">
            “A visionary who transformed education for rural youth.”
          </p>
        </div>
      </section>

      {/* INSPIRATION STORY */}
      <section className="inspiration-story container">
        <div className="story-text" data-aos="fade-right">
          <h4>Our Guiding Light</h4>
          <h2>Late Sahakar Maharshi Bhausaheb Santuji Thorat</h2>
          <p>
            Late Sahakar Maharshi Bhausaheb Santuji Thorat dedicated his life to the upliftment of society through
            education, social reform, and cooperative movements. His vision of bringing quality education to rural
            communities laid the foundation for our institution. His values continue to inspire our academic and social endeavors.
          </p>
          <p>
            His journey reminds us that education is not just about academic knowledge but also about instilling values,
            empowering the underprivileged, and building a better tomorrow for society.
          </p>
        </div>
        <div className="story-image" data-aos="fade-left">
          <img src={inspirationImg} alt="Our Inspiration" />
        </div>
      </section>

      {/* TIMELINE SECTION */}
      <section className="timeline-section container">
        <h2 data-aos="fade-up">Journey of Inspiration</h2>
        <div className="timeline">
          {timeline.map((item, i) => (
            <div className="timeline-item" key={i} data-aos="fade-up" data-aos-delay={i * 150}>
              <div className="timeline-year">{item.year}</div>
              <div className="timeline-event">{item.event}</div>
            </div>
          ))}
        </div>
      </section>

      {/* QUOTES SECTION */}
      <section className="quotes-section container">
        <h2 data-aos="fade-up">Words That Guide Us</h2>
        <div className="quotes-grid">
          {quotes.map((q, i) => (
            <div className="quote-card" key={i} data-aos="zoom-in" data-aos-delay={i * 150}>
              <p>"{q.text}"</p>
              <h4>- {q.author}</h4>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
