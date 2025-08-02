import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom'; // 👈 Import to detect route changes
import 'bootstrap/dist/css/bootstrap.min.css';
import './AdmissionSection.css';
import AOS from 'aos';
import 'aos/dist/aos.css';

export function AdmissionSection() {
  const [activeTab, setActiveTab] = useState('Eligibility Criteria');
  const location = useLocation(); // 👈 Detects route changes

  const tabContent = {
    'Eligibility Criteria': (
      <>
        <p>
          Minimum 50% aggregate in 10+2/Class 12<sup>th</sup> or equivalent examination with English as a subject
          from a Govt. approved institution in any stream.
          (At least 45% for reserved categories from Maharashtra).
        </p>
        <p className="text-center"><strong>OR</strong></p>
        <p>
          Minimum 60% aggregate in a 3-year Diploma from any Govt. approved institution with English as a subject.
        </p>
      </>
    ),
    'Selection Criteria': (
      <p>
        Candidates are selected based on merit in the qualifying examination and/or entrance test,
        followed by a personal interview.
      </p>
    ),
    'Fees': (
      <p>
        The annual fee structure varies by program. Please visit our <a href="/fees">Fees Page</a> for complete details.
      </p>
    ),
    'Duration': (
      <p>
        The duration of the program is typically 3 to 4 years, depending on the course selected.
      </p>
    ),
    'Scholarships': (
      <p>
        Merit-based and need-based scholarships are available. Check eligibility on the <a href="/scholarships">Scholarship Page</a>.
      </p>
    )
  };

  // Scroll to top when this page is opened or reloaded
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }, [location.key]); // 👈 Runs every time this route is visited

  return (
    <div>
      {/* 1. Admission Banner Section */}
      <div className="admission-banner text-white d-flex align-items-center">
        <div className="container">
          <div className="row align-items-center">
            {/* Left Side Content */}
            <div className="col-md-7" data-aos="fade-right">
              <h2 className="fw-bold">
                Steer the future of finance with your strategies <br />
                in Bharat’s trillion-dollar economy
              </h2>
              <p className="lead mt-3">
                <span className="badge bg-warning text-dark me-2">#LearnToLead</span>
                with our <strong>B.Com</strong>
              </p>
              <div className="ribbon-text mt-4">
                <span className="ribbon">
                  A <strong className="highlight-text">4-decade legacy</strong> of educational excellence
                </span>
              </div>
              <h3 className="mt-4 fw-bold">
                Applications Open for 2025 <span className="mx-2">|</span> 4 Years <span className="fs-6">Full Time</span>
              </h3>
            </div>

            {/* Right Side Form */}
            <div className="col-md-5 d-flex justify-content-center" data-aos="fade-left">
              <div className="form-box bg-white text-dark rounded p-4">
                <form>
                  <div className="mb-2">
                    <input type="text" className="form-control" placeholder="Enter Candidate Name *" required />
                  </div>
                  <div className="mb-2">
                    <input type="email" className="form-control" placeholder="Enter Email Address *" required />
                  </div>
                  <div className="mb-2">
                    <input type="tel" className="form-control" placeholder="+91 Enter Mobile Number *" required />
                  </div>
                  <div className="mb-2">
                    <input type="text" className="form-control" placeholder="Enter OTP" />
                  </div>
                  <div className="mb-2 d-flex gap-2">
                    <select className="form-select">
                      <option>Select State *</option>
                    </select>
                    <select className="form-select">
                      <option>Select City *</option>
                    </select>
                  </div>
                  <div className="mb-2">
                    <select className="form-select">
                      <option>B.Com</option>
                    </select>
                  </div>
                  <div className="mb-2">
                    <select className="form-select">
                      <option>Select Course</option>
                    </select>
                  </div>
                  <div className="mb-2">
                    <input type="text" className="form-control" placeholder="Enter Captcha" />
                  </div>
                  <div className="form-check mb-2">
                    <input className="form-check-input" type="checkbox" id="agree" />
                    <label className="form-check-label" htmlFor="agree">
                      I agree to receive information regarding my submitted enquiry by signing up on MIT-WPU *
                    </label>
                  </div>
                  <button type="submit" className="btn btn-danger w-100">SUBMIT</button>
                  <div className="text-center mt-2">
                    <a href="#" className="text-primary text-decoration-underline">EXISTING USER LOGIN</a>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. BTech Banner Section */}
      <section className="btech-banner text-white d-flex align-items-center">
        <div className="container">
          <div className="row align-items-center">
            {/* Left Text Section */}
            <div className="col-lg-6" data-aos="fade-up">
              <h1 className="display-4 fw-bold">B.Tech Programme</h1>
              <p className="mt-3">
                The B.Tech programmes at MIT-WPU, Pune, designed by industry experts and distinguished academics, 
                offer world-class education in diverse engineering disciplines like Computer Science, Mechanical, 
                E&TC, Automobile, and more.
              </p>
              <h5 className="mt-4 mb-2">Key Features:</h5>
              <ul className="features-list">
                <li>➤ Future ready and industry relevant curriculum with skill enhancement courses</li>
                <li>➤ Highly accomplished and inspiring faculty with multiple patents to their credit</li>
              </ul>
              <button className="btn btn-light rounded-pill px-4 py-2 mt-4 fw-semibold">
                Download Brochure <span className="icon-circle ms-2">⌄</span>
              </button>
            </div>
            <div className="col-lg-6 d-none d-lg-block" data-aos="zoom-in">
              {/* Background image handled by CSS */}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Admission Details Section */}
      <div className="container my-5" data-aos="fade-up">
        <h2 className="fw-bold mb-4 text-uppercase text-center">Admission Details</h2>
        <div className="row">
          {/* Tabs */}
          <div className="col-md-4 mb-3">
            <ul className="nav flex-column tab-list">
              {Object.keys(tabContent).map((tab, index) => (
                <li
                  key={index}
                  className={`custom-tab nav-item ${activeTab === tab ? 'active-tab' : ''}`}
                  onClick={() => setActiveTab(tab)}
                >
                  <span>{tab}</span>
                  {activeTab === tab && <span className="arrow">→</span>}
                </li>
              ))}
            </ul>
          </div>
          {/* Content */}
          <div className="col-md-8">
            <div className="content-box shadow-sm bg-white p-4 rounded-4 border-start border-3 border-success">
              {tabContent[activeTab]}
            </div>
          </div>
        </div>
      </div>

      {/* 4. Business Banner (CTA) */}
      <section className="business-banner">
        <div className="content">
          <h1>
            Envisioning a future as a <br />
            business leader through top-tier training?
          </h1>
          <button className="apply-btn">Apply Now</button>
        </div>
        <div className="image-box">
          <img src="../../public/applynow.png" alt="Business Woman" style={{ height: "300px" }} />
        </div>
      </section>
    </div>
  );
}
