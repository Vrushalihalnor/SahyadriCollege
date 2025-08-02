import React, { useEffect } from "react";
import './Admissionsm.css'; 
import '../Naccnav/Nacclayout/NaacBar.css';
import AOS from "aos";
import "aos/dist/aos.css";
import heroBg from "../../assets/SahyadriCollege.jpg";

const Admissionsm = () => {
  useEffect(() => {
    AOS.init({ duration: 1200 });
  }, []);

  return (
    <div className="admission-page"> {/* 👈 Added wrapper for background */}
      <section className="inspiration-hero" style={{ backgroundImage: `url(${heroBg})` }}>
        <div className="inspiration-overlay">
          <h1 data-aos="fade-up">Admission</h1>
          <p data-aos="fade-up" data-aos-delay="200">
            “A visionary who transformed education for rural youth.”
          </p>
        </div>
      </section>

      <div className="divider"></div>

      <button className="btn">Click here for Online Admission 2025 - 2026</button>
      <button className="btn">M.Sc. Computer Science Merit List - II - Last Date For Admission 27/06/2025</button>

      <p className="para">
        प्रथम वर्ष बी.ए. / बी.कॉम. / बी.एस्सी / बी.एस्सी कॉम्पुटर सायन्स / बी.सी.ए सायन्स या वर्गाचे प्रवेश दिनांक 09 / 05 / 2025 पासून सुरु होत आहे.
      </p>
      <p className="para">
        प्रवेश प्रक्रियेसाठी ऑफलाइन नाव नोंदणी दिनांक 06 / 05 / 2025 पासून महाविद्यालयामध्ये सुरू झालेली आहे.
      </p>

      <p className="title-green">प्रथम वर्ष प्रवेश प्रक्रिया 2025-2026</p>
      <p className="title-red">राष्ट्रीय शैक्षणिक धोरण NEP २०२० नुसार प्रवेश प्रक्रिया</p>
      <p className="title">अभ्यासक्रम संरचना व श्रेयांक पद्धती माहितीपत्रक</p>
      <p className="title-yellow">Admission Notice 2025-2026</p>
    </div>
  );
};

export default Admissionsm;
