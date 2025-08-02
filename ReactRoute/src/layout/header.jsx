import React from "react";
import { NavLink } from "react-router-dom";
import './header.css';
import clglogo from '../assets/clglogo.png';
import bsthorat from '../assets/bsthorat.png';
import icon from './icon.png';
// Define menu structure
const menuItems = [
  { name: "HOME", path: "/" },
  {
    name: "About Us", dropdown: [
      { name: "our-inspiration", path: "/our-inspiration" },
      { name: "campus", path: "/campus" },
    ],
  },
  {
    name: "NAAC/IQAC",path:"/naacnav"
  },
  { name: "COMMITTEES", path: "/" },
  { name: "ADMISSIONS", path: "/admission" },
  { name: "DEPARTMENTS", path: "/dept" },
  { name: "EXAMINATION", path: "/examination" },
  { name: "STUDENT CORNER", path: "" },
  {
    name: "LIBRARY",
    dropdown: [
      { name: "OPAC", path: "/opac" },
      { name: "ABOUT LIBRARY", path: "/Aboutlibrary" },
      { name: "RULES AND REGULATION", path: "/antarangmasik" },
      { name: "NEWS PAPER", path: "/Newspaper" },
      { name: "LIBRARY ACTIVITIES", path: "/Libraryactivity" },
    ],
  },
  {
    name: "FACILITIES",
    dropdown: [
      { name: "E‑LEARNING ROOM", path: "/e-learning-room" },
      { name: "FACILITIES FOR DIVYANGJAN", path: "/divyangjan-facilities" },
      { name: "PERSONAL COUNSELING", path: "/personal-counseling" },
      { name: "HOSTEL", path: "/hostel" },
      { name: "CANTEEN", path: "/canteen" },
      { name: "PARKING", path: "/parking" },
      { name: "GYM", path: "/gym" },
      { name: "ICT INFRASTRUCTURE", path: "/ict-infrastructure" },
      { name: "Y.C.M.O.U", path: "/ycmou" },
    ],
  },
  { name: "ACTIVITIES", path: "" },
  { name: "RTI", path: "/RTI" },
  { name: "ADMINISTRATIVE OFFICE", path: "/Administrative" },
  { name: "CONTACT", path: "" },
];

export const Header = () => (
  <>
    <div className="header-nav">
      <div className="clglogo">
        <img src={clglogo} alt="Logo" />
      </div>
      <div className="clgdata">
       <p style={{ color: "white" }}>बहुजन हिताय बहुजन सुखाय</p>

        <h3>Sahyadri Bahujan Vidya Prasarak Samaj's</h3>
        <h1 style={{ color: "white" }}>
          SAHAKAR MAHARSHI BHAUSAHEB SANTUJI THORAT COLLEGE OF ARTS, SCIENCE AND COMMERCE, SANGAMNER
        </h1>
        <h3>
          Tal‑Sangamner, Dist‑Ahmednagar, (422605) <span>NAAC Accredited 'B' Grade</span>
        </h3>
      </div>
      <div className="thorat-img">
        <img src={bsthorat} alt="Thorutji Image" />
      </div>
    </div>

  <div className="navbar">
  <div className="navbar-inner">
    {/* Scrollable container */}
    <div className="menus-wrapper">
      <div className="menus-container">
        {menuItems.map((menu, i) =>
          menu.dropdown ? (
            <div key={i} className="menus dropdown">
              <a href="#" className="no-underline">{menu.name}</a>
              <div className="dropdown-content">
                {menu.dropdown.map((sub, si) => (
                  <NavLink key={si} to={sub.path}>{sub.name}</NavLink>
                ))}
              </div>
            </div>
          ) : (
            <div key={i} className="menus">
              <NavLink to={menu.path}>{menu.name}</NavLink>
            </div>
          )
        )}
      </div>
    </div>

    {/* Sticky Arrow Icon */}
    <img src={icon} alt="Scroll Icon" className="logo-icon" />

    {/* More Button */}
    <div className="buttons">
      <h2>More</h2>
      <div className="more-hover">
        <div className="div">
          <a href="#">Student Login</a>
          <a href="#">Admin Login</a>
        </div>
      </div>
    </div>
  </div>
</div>


  </>
);
