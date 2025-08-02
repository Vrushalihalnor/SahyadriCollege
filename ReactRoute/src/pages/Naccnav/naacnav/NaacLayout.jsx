// src/pages/Naccnav/naacnav/NaacLayout.jsx
import React from "react";
import { Outlet } from "react-router-dom";
import './NaacLayout.css';
import NaacBar from "../Nacclayout/NaacBar";
import NaacSlider from "./NaacSlider";

const NaacLayout = () => {
  return (
    <div>
      <NaacBar />
      <div className="below">
        {/* Left Sidebar */}
        <NaacSlider />

        {/* Right Content Area (changes based on route) */}
        <div className="right">
          <Outlet /> {/* <-- This is where child pages will load */}
        </div>
      </div>
    </div>
  );
};

export default NaacLayout;
