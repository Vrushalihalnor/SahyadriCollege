import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
// import "./ReportsPage.css";
import { FaFilePdf, FaLeaf, FaAward, FaUniversity } from "react-icons/fa";

const documents = [
  { title: "Green Audit Report", link: "/pdfs/green-audit.pdf" },
  { title: "ISO Certification", link: "/pdfs/iso-certification.pdf" },
  { title: "AAA Accreditation", link: "/pdfs/aaa-report.pdf" },
  { title: "AISHE Report", link: "/pdfs/aishe-report.pdf" },
  { title: "MIS Report", link: "/pdfs/mis-report.pdf" },
];

export default function GreenAuditPage() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <div className="green-audit-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-overlay">
          <h1 data-aos="fade-up">Green Audit / ISO / AAA / AISHE & MIS</h1>
          <p data-aos="fade-up" data-aos-delay="200">
            Transparency, sustainability, and academic quality are at the core of our institution.
            Explore our reports and certifications that highlight our commitment to excellence.
          </p>
        </div>
      </section>

      {/* Intro Section */}
      <section className="intro-section">
        <h2 data-aos="fade-right">Our Commitment to Quality & Sustainability</h2>
        <p data-aos="fade-left">
          At Sahakar Maharshi Bhausaheb Santuji Thorat College, we prioritize a structured
          approach towards academic excellence, environmental sustainability, and institutional growth.
          These certifications and audits are not just formalities — they are a reflection of our dedication
          to creating a transparent, eco-friendly, and high-performing academic ecosystem.
        </p>
      </section>

      {/* About Each Report */}
      <section className="about-documents">
        <div className="about-item" data-aos="fade-up">
          <FaLeaf className="about-icon" />
          <h3>Green Audit</h3>
          <p>
            Our Green Audit focuses on sustainable practices, energy efficiency, and resource conservation.
            It ensures our campus operates in an eco-friendly manner, contributing to a greener future.
          </p>
        </div>
        <div className="about-item" data-aos="fade-up" data-aos-delay="200">
          <FaAward className="about-icon" />
          <h3>ISO Certification</h3>
          <p>
            ISO Certification reflects our adherence to global quality standards in education, administration,
            and institutional management for continuous improvement.
          </p>
        </div>
        <div className="about-item" data-aos="fade-up" data-aos-delay="400">
          <FaUniversity className="about-icon" />
          <h3>AAA, AISHE & MIS</h3>
          <p>
            Academic and Administrative Audits (AAA), AISHE participation, and MIS reports provide comprehensive
            insights into our academic growth, governance, and overall institutional performance.
          </p>
        </div>
      </section>

      {/* Why It Matters Section */}
      <section className="why-section">
        <h2 data-aos="fade-up">Why Are These Audits & Certifications Important?</h2>
        <p data-aos="fade-up" data-aos-delay="200">
          These reports help us maintain transparency, achieve academic excellence, and ensure compliance with
          regulatory requirements. They also serve as benchmarks for our performance and areas for growth,
          fostering accountability and trust among students, parents, and stakeholders.
        </p>
      </section>

      {/* Document Cards */}
      <section className="document-section">
        <h2 data-aos="fade-up">Download Reports & Certifications</h2>
        <div className="document-grid">
          {documents.map((doc, index) => (
            <a
              key={index}
              href={doc.link}
              target="_blank"
              rel="noopener noreferrer"
              className="document-card"
              data-aos="zoom-in"
            >
              <FaFilePdf className="pdf-icon" />
              <h3>{doc.title}</h3>
              <p>Click to view or download</p>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
