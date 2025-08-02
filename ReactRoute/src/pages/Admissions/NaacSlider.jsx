import React from 'react';
import '../Naccnav/naacnav/NaacSlider.module.css';
import { Link, NavLink } from 'react-router-dom';

function NaacSlider() {
  return (
    <div className="left">
      <div className="sidebar-container">
        <ul>
          <li>
            <NavLink to="/">
            ABOUT NAAC / IQAC
            </NavLink>
          </li>
          <li>
            <NavLink to="/iqac">
            IQAC Committee
            </NavLink>
          </li>
          <li>
            <NavLink to="/ssr">
            SSR Documents
            </NavLink>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default NaacSlider;
