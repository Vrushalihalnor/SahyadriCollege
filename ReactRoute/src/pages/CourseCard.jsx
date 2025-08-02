import React, { useState } from 'react';
import styles from './CourseCard.module.css'; // ✅ import the CSS Module
import courses from './CourseCard.json';
import { useNavigate } from 'react-router-dom';

const tabs = [
  "Undergraduate Programmes",
  "Postgraduate Programmes",
  "Diploma and Certificate Programmes",
  "International Admissions",
  "Ph.D."
];

export const CourseCards = () => {
  const [activeTab, setActiveTab] = useState(0);
  const navigate = useNavigate();

  const handleCardClick = (course) => {
    navigate('/AdmissionSection', {
      state: { course } // 👈 passing course data
    });
  };

  return (
    <div className={styles.admissionWrapper}>
      <h2 className={styles.heading}>Dive into Our Diverse Range of Courses</h2>

      <div className={styles.tabContainer}>
        {tabs.map((tab, index) => (
          <div
            key={index}
            className={`${styles.tab} ${activeTab === index ? styles.active : ''}`}
            onClick={() => setActiveTab(index)}
          >
            {tab}
          </div>
        ))}
      </div>

      <div className={styles.cardContainer}>
        {courses.map((course, index) => (
          <div
            className={styles.card}
            key={index}
            onClick={() => handleCardClick(course)}
            style={{ backgroundImage: `url(${course.image})` }}
          >
            <div className={styles.cardOverlay} />
            <div className={styles.cardContent}>
              <h3>{course.title}</h3>
              <div className={styles.arrowButton}>→</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
