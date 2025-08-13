import React, { useEffect } from "react";
import styles from "./AboutContent.module.css"; // ✅ Updated import
import AOS from "aos";
import "aos/dist/aos.css";
import { FaUniversity, FaUsers, FaAward, FaChalkboardTeacher } from "react-icons/fa";
import CountUp from "react-countup";
import heroBg from "./assets/mit-campus.jpg";
import aboutImg from "./assets/mit-campus.jpg";
import ctaBg from "./assets/mit-campus.jpg";
import founderImg from "./assets/mit-campus.jpg";
import gallery1 from "./assets/mit-campus.jpg";
import gallery2 from "./assets/mit-campus.jpg";
import gallery3 from "./assets/mit-campus.jpg";

export default function Aboutus() {
  useEffect(() => {
    AOS.init({ duration: 1200 });
  }, []);

  const aboutContent = {
    title: "About Our Institution",
    subtitle: "Empowering Education Since 1990",
    paragraphs: [
      "Sahakar Maharshi Bhausaheb Santuji Thorat College of Arts, Science, and Commerce, Sangamner—established in 1990 and affiliated with Savitribai Phule Pune University—is a leading educational institution dedicated to academic excellence and holistic student development.",
      "Our institution offers a wide range of undergraduate and postgraduate programs, focusing on providing quality education to students from rural and underprivileged backgrounds.",
    ],
    image: aboutImg,
  };

  const founder = {
    name: "Late Sahakar Maharshi Bhausaheb Santuji Thorat",
    role: "Founder & Visionary",
    description:
      "The college was founded under the visionary leadership of Late Sahakar Maharshi Bhausaheb Santuji Thorat, a renowned social reformer and educationist.",
    image: founderImg,
  };

  const skills = [
    { skill: "Quality Education", value: 95 },
    { skill: "Research & Development", value: 88 },
    { skill: "Community Engagement", value: 92 },
    { skill: "Cultural & Sports Activities", value: 85 },
  ];

  const stats = [
    { icon: <FaUniversity />, number: 30, label: "Years of Excellence" },
    { icon: <FaUsers />, number: 5000, label: "Students Enrolled" },
    { icon: <FaChalkboardTeacher />, number: 120, label: "Expert Faculty" },
    { icon: <FaAward />, number: 50, label: "Awards & Recognitions" },
  ];

  const gallery = [
    {
      image: gallery1,
      title: "Modern Library",
      description: "A well-equipped library with thousands of books, journals, and digital resources.",
    },
    {
      image: gallery2,
      title: "Advanced Laboratories",
      description: "State-of-the-art labs for hands-on learning in science and technology.",
    },
    {
      image: gallery3,
      title: "Seminar Halls",
      description: "Spacious seminar halls for guest lectures, workshops, and events.",
    },
  ];

  return (
    <div>
      <section className={styles.hero} style={{ backgroundImage: `url(${heroBg})` }}>
        <div className={styles.heroOverlay}>
          <h1 data-aos="fade-up">About Us</h1>
          <p data-aos="fade-up" data-aos-delay="200">Home / About Us</p>
        </div>
      </section>

      <section className={`${styles.aboutSection} ${styles.container}`}>
        <div className={styles.aboutImage} data-aos="fade-right">
          <img src={aboutContent.image} alt="About College" />
        </div>
        <div className={styles.aboutText} data-aos="fade-left">
          <h4>{aboutContent.title}</h4>
          <h2>{aboutContent.subtitle}</h2>
          {aboutContent.paragraphs.map((para, i) => <p key={i}>{para}</p>)}
        </div>
      </section>

      <section className={`${styles.aboutSection} ${styles.container}`}>
        <div className={styles.aboutImage} data-aos="fade-right">
          <img src={founder.image} alt={founder.name} />
        </div>
        <div className={styles.aboutText} data-aos="fade-left">
          <h4>Founder</h4>
          <h2>{founder.name}</h2>
          <p><strong>{founder.role}</strong></p>
          <p>{founder.description}</p>
        </div>
      </section>

      <section className={`${styles.skillsSection} ${styles.container}`}>
        <h2 data-aos="fade-up">Our Skills</h2>
        <p data-aos="fade-up" data-aos-delay="100">
          We excel in various educational and extracurricular domains.
        </p>
        <div className={styles.skillsBars}>
          {skills.map((item, i) => (
            <div className={styles.skill} key={i} data-aos="fade-right" data-aos-delay={i * 100}>
              <div className={styles.skillName}>
                <span>{item.skill}</span>
                <span>{item.value}%</span>
              </div>
              <div className={styles.progressBar}>
                <div className={styles.progress} style={{ width: `${item.value}%` }}></div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className={`${styles.gallerySection} ${styles.container}`}>
        <h2 data-aos="fade-up">Campus Highlights</h2>
        <div className={styles.galleryList}>
          {gallery.map((item, i) => (
            <div className={styles.galleryItem} key={i} data-aos="fade-up" data-aos-delay={i * 150}>
              <div className={styles.galleryImage}>
                <img src={item.image} alt={item.title} />
              </div>
              <div className={styles.galleryInfo}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.stats}>
        {stats.map((stat, i) => (
          <div key={i} data-aos="zoom-in" data-aos-delay={i * 100}>
            <div className={styles.statIcon}>{stat.icon}</div>
            <h3><CountUp start={0} end={stat.number} duration={3} />+</h3>
            <p>{stat.label}</p>
          </div>
        ))}
      </section>

      <section className={styles.ctaSection} style={{ backgroundImage: `url(${ctaBg})` }}>
        <div className={styles.ctaOverlay} data-aos="fade-up">
          <h4>Join Us Today</h4>
          <h2>Shape Your Future With Sahyadri College</h2>
          <button className={styles.contactBtn}>Get Started</button>
        </div>
      </section>
    </div>
  );
}
