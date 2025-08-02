import React, { useEffect, useState } from "react";
import styles from "./Campus.module.css";
import AOS from "aos";
import "aos/dist/aos.css";
import {
  FaUniversity,
  FaBook,
  FaFootballBall,
  FaHome,
  FaWifi,
  FaChalkboardTeacher,
  FaTimes,
} from "react-icons/fa";
import campusImg from "./assets/imgi_6_default.jpg";
import gallery1 from "./assets/imgi_6_default.jpg";
import gallery2 from "./assets/imgi_7_default.jpg";
import gallery3 from "./assets/imgi_8_default.jpg";
import gallery4 from "./assets/imgi_9_default.jpg";
import gallery5 from "./assets/imgi_9_default.jpg";
import gallery6 from "./assets/imgi_9_default.jpg";
import gallery7 from "./assets/imgi_9_default.jpg";
import gallery8 from "./assets/imgi_9_default.jpg";

export default function Campus() {
  const [lightboxImg, setLightboxImg] = useState(null);

  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  const facilities = [
    { icon: <FaBook />, title: "Library", desc: "State-of-the-art library with 20,000+ books & e-resources." },
    { icon: <FaChalkboardTeacher />, title: "Smart Classrooms", desc: "Technology-enabled classrooms for interactive learning." },
    { icon: <FaFootballBall />, title: "Sports Facilities", desc: "Well-maintained playgrounds for indoor & outdoor sports." },
    { icon: <FaHome />, title: "Hostel", desc: "Separate hostels for boys & girls with modern amenities." },
    { icon: <FaWifi />, title: "Wi-Fi Campus", desc: "High-speed internet connectivity throughout the campus." },
    { icon: <FaUniversity />, title: "Auditorium", desc: "Spacious auditorium for events, seminars, and workshops." },
  ];

  const galleryImages = [gallery1, gallery2, gallery3, gallery4, gallery5, gallery6, gallery7, gallery8];

  return (
    <div className={styles.campusPage}>
      {/* Hero Section */}
      <section
        className={styles.hero}
        style={{ backgroundImage: `url(${campusImg})` }}
      >
        <div className={styles.heroOverlay}>
          <h1 data-aos="fade-up">Our Campus</h1>
          <p data-aos="fade-up">Home / Campus</p>
        </div>
      </section>

      {/* Campus Overview */}
      <section className={`${styles.campusOverview} ${styles.container}`}>
        <div className={styles.overviewText} data-aos="fade-right">
          <h2>Welcome to Sahyadri College Campus</h2>
          <p>
            Our campus is a vibrant hub of learning, innovation, and cultural
            activities. Spread over a lush green area, the college offers
            state-of-the-art facilities to foster academic excellence and
            holistic development.
          </p>
        </div>
        <div className={styles.overviewImage} data-aos="fade-left">
          <img src={campusImg} alt="Campus" />
        </div>
      </section>

      {/* Facilities Section */}
      <section className={`${styles.facilities} ${styles.container}`}>
        <h2 data-aos="fade-up">Campus Facilities</h2>
        <div className={styles.facilityGrid}>
          {facilities.map((facility, index) => (
            <div className={styles.facilityCard} key={index} data-aos="zoom-in">
              <div className={styles.facilityIcon}>{facility.icon}</div>
              <h3>{facility.title}</h3>
              <p>{facility.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Gallery Section */}
      <section className={`${styles.campusGallery} ${styles.container}`}>
        <h2 data-aos="fade-up">Campus Gallery</h2>
        <div className={styles.galleryGrid}>
          {galleryImages.map((img, index) => (
            <img
              src={img}
              alt={`Campus ${index + 1}`}
              key={index}
              data-aos="zoom-in"
              onClick={() => setLightboxImg(img)}
            />
          ))}
        </div>
      </section>

      {/* Lightbox */}
      {lightboxImg && (
        <div className={styles.lightbox} onClick={() => setLightboxImg(null)}>
          <span className={styles.closeBtn}>
            <FaTimes />
          </span>
          <img src={lightboxImg} alt="Enlarged" />
        </div>
      )}

      {/* CTA */}
      <section
        className={styles.ctaSection}
        style={{ backgroundImage: `url(${campusImg})` }}
      >
        <div className={styles.ctaOverlay}>
          <h2 data-aos="fade-up">Want to Visit Our Campus?</h2>
          <p data-aos="fade-up">
            Experience the vibrant academic and cultural environment of Sahyadri
            College.
          </p>
          <button className={styles.contactBtn} data-aos="fade-up">
            Schedule a Visit
          </button>
        </div>
      </section>
    </div>
  );
}
