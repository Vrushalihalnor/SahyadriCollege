import React from "react";
import { NavLink, Outlet } from "react-router-dom";
import "./ActivityGuide.css";

const ActivitiesMiscMenu = () => {
  return (
    <div>
      <div className="ActivitiesMisc">
        <NavLink to="ExtensionActivity" className="activity-btn">
          Extension Activity
        </NavLink>
        <NavLink to="LanguageLab" className="activity-btn">
          Language Lab
        </NavLink>
        <NavLink to="ParentTeacherAssociation" className="activity-btn">
          Parent Teacher Association
        </NavLink>
        <NavLink to="StudentWelfare" className="activity-btn">
          Student Welfare
        </NavLink>
      </div>
      <Outlet />
    </div>
  );
};

export default ActivitiesMiscMenu;
