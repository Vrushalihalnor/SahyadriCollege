import React, { useEffect, useState } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import './Applynow.css';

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

export function AdmissionDetails() {
  const [activeTab, setActiveTab] = useState('Eligibility Criteria');

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  return (
    <div>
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
      <section className="business-banner">
      <div className="content">
        <h1>
          Envisioning a future as a <br />
          business leader through top-tier training?
        </h1>
        <button className="apply-btn">Apply Now</button>
      </div>
      <div className="image-box">
        <img src="../../public/applynow.png" alt="Business Woman" style={{height:"300px"}}/>
      </div>
    </section>
    </div>
  );
}
