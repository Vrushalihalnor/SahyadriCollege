import React from "react";
import { NavLink } from "react-router-dom";
import styles from './header.module.css'; 
import clglogo from '../assets/clglogo.png';
import bsthorat from '../assets/bsthorat.png';
import icon from './icon.png';

const menuItems = [
  { name: "HOME", path: "/" },
  {
    name: "About Us",
    dropdown: [
      { name: "About Us", path: "/our-inspiration" },
      { name: "Inspirations", path: "/AboutUs" },
      { name: "Campus", path: "/campus" },
      { name: "ExaminationProfile", path: "/ExaminationProfile" },
      { name: "Research", path: "/Research" },
      { name: "Toppers", path: "/Toppers" },
      { name: "Important Notices", path: "/ImportantNotices" },
      { name: "Eligibility Number List", path: "/EligibilityNumberList" },
      { name: "Time Table", path: "/TimeTable" },
      { name: "Results", path: "/Results" },
      { name: "Examination Grievances", path: "/ExaminationGrievances" },
    ],
  },
  {
    name: "NAAC/IQAC",
    dropdown: [
      { name: "NaacAbout", path: "/NaacAbout" },
      { name: "NaacIqac", path: "/NaacIqac" },
      { name: "ssr-docs", path: "/ssr-docs" },
    ],
  },
  {
    name: "COMMITTEES",
    dropdown: [
      { name: "IQAC", path: "/IQAC" },
      { name: "College Development", path: "/CollegeDevelopment" },
      { name: "Student Development Welfare", path: "/StudentDevelopmentWelfare" },
      { name: "Academic & Cultural", path: "/AcademicCultural" },
      { name: "Administrative", path: "/AdministrativeCommittee" },
    ],
  },
  { name: "ADMISSIONS", path: "/admission" },
  { name: "DEPARTMENTS", path: "/dept" },
  { name: "EXAMINATION", path: "/ExaminationGrievances" },
  { name: "STUDENT CORNER", path: "" },
  {
    name: "LIBRARY",
    dropdown: [
      { name: "Library", path: "/Library" },
      { name: "Library Activities", path: "/opac" },
      { name: "About Library", path: "/AboutLibrary" },
      { name: "Rules and Regulation", path: "/antarangmasik" },
      { name: "News Paper", path: "/Newspaper" },
    ],
  },
  {
    name: "FACILITIES",
    dropdown: [
      { name: "E-Learning Room", path: "/e-learning-room" },
      { name: "Facilities for Divyangjan", path: "/divyangjan-facilities" },
      { name: "Personal Counseling", path: "/personal-counseling" },
      { name: "Hostel", path: "/hostel" },
      { name: "Canteen", path: "/canteen" },
      { name: "Parking", path: "/parking" },
      { name: "Gym", path: "/gym" },
      { name: "ICT Infrastructure", path: "/ict-infrastructure" },
      { name: "Y.C.M.O.U", path: "/ycmou" },
    ],
  },
  {
    name: "ACTIVITIES",
    dropdown: [
      { name: "Seminar", path: "/Seminar" },
      { name: "Activities Guidance", path: "/ActivitiesGuidance" },
      { name: "Misc Menu", path: "/ActivitiesMiscMenu" },
      { name: "Sports", path: "/ActivitiesSportsMenu" },
      { name: "Gallery", path: "/ActivitiesGalleryMenu" },
    ],
  },
  { name: "RTI", path: "/RTI" },
  { name: "ADMINISTRATIVE OFFICE", path: "/Administrative" },
  { name: "CONTACT", path: "" },
];

export const Header = () => (
  <>
    {/* Header Top Section */}
    <div className={styles.customHeaderNav}>
      <div className={styles.customClgLogo}>
        <img src={clglogo} alt="Logo" />
      </div>
      <div className={styles.customClgData}>
        <p style={{ color: "black" }}>बहुजन हिताय बहुजन सुखाय</p>
        <h3>Sahyadri Bahujan Vidya Prasarak Samaj's</h3>
        <h1 style={{ color: "black" }}>
          SAHAKAR MAHARSHI BHAUSAHEB SANTUJI THORAT COLLEGE OF ARTS, SCIENCE AND COMMERCE, SANGAMNER
        </h1>
        <h2>
          Tal-Sangamner, Dist-Ahmednagar, (422605) <br /> <span style={{color:"#ffffff"}}>NAAC Accredited 'B' Grade</span>
        </h2>
      </div>
      <div className={styles.customThoratImg}>
        <img src={bsthorat} alt="Thorutji Image" />
      </div>
    </div>

    {/* Navbar */}
    <div className={styles.customNavbar}>
      <div className={styles.customNavbarInner}>
        <div className={styles.customMenusWrapper}>
          <div className={styles.customMenusContainer}>
            {menuItems.map((menu, i) =>
              menu.dropdown ? (
                <div key={i} className={`${styles.customMenus} ${styles.customDropdown}`}>
            <NavLink to="#" onClick={(e) => e.preventDefault()}>{menu.name}</NavLink>


                  <div className={styles.customDropdownContent}>
                    {menu.dropdown.map((sub, si) => (
                      <div key={si} className={styles.dropdownname}>
                        <NavLink to={sub.path}>
                          <span className={styles.menuIcon}><i class="ri-arrow-right-s-line"></i></span> {sub.name}
                        </NavLink>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div key={i} className={styles.customMenus}>
                  <NavLink to={menu.path} end>
  {menu.name}
</NavLink>

                </div>
              )
            )}
          </div>
        </div>

        {/* Scroll Icon */}
        <img src={icon} alt="Scroll Icon" className={styles.logoIcon} />

        {/* Buttons */}
        <div className={styles.customButtons}>
          <h2>More</h2>
          <div className={styles.customMoreHover}>
            <div className={styles.customDiv}>
              <a href="#">Student Login</a>
              <a href="#">Admin Login</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </>
);
