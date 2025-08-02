import React, { useEffect } from "react";
import './NaacBar.css';
import AOS from "aos";
import "aos/dist/aos.css";
import heroBg from "../../../assets/SahyadriCollege.jpg";

function NaacBar () { useEffect(() => {
    AOS.init({ duration: 1200 });
  }, []);
    return (
       <section className="inspiration-hero" style={{ backgroundImage: `url(${heroBg})` }}>
      <div className="inspiration-overlay">
        <h1 data-aos="fade-up">NAAC/IQAC</h1>
        <p data-aos="fade-up" data-aos-delay="200">
          “A visionary who transformed education for rural youth.”
        </p>
      </div>
    </section>
    )
}

export default NaacBar