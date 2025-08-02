import React, { useEffect } from 'react';
import './Antarangmasik.css';
import { Card } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import AOS from 'aos';
import 'aos/dist/aos.css';

export default function AntarangList() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
    });
  }, []);

  const antarangData = [
    { year: '2023 - 2024', link: 'https://www.smbstcollege.com/uploads/page_files/Antrang_Pustika_File_2024.pdf' },
    { year: '2022 - 2023', link: 'https://www.smbstcollege.com/uploads/page_files/Antrang-2022-2023_-_FINAL.pdf' },
    { year: '2021 - 2022', link: 'https://drive.google.com/file/d/1jktLFAYbstVrdCwV8XDUUYmGyJe0Egaj/view' },
    { year: '2018 - 2019', link: 'https://www.smbstcollege.com/uploads/page_files/Sahyadri_Antaranga_2018-19.pdf' },
    { year: '2017 - 2018', link: 'https://www.smbstcollege.com/uploads/page_files/Sahyadri_Antaranga_2017-18.pdf' }
  ];

  const scienceData = [
    { title: 'Science Galaxy January 2021', link: 'https://www.smbstcollege.com/uploads/page_files/Science_Galaxy_January_2021_(mini).pdf' },
    { title: 'Science Galaxy December 2020', link: 'https://www.smbstcollege.com/uploads/page_files/Science_Galaxy_December_2020_(mini).pdf' }
  ];

  const departmentData = {
    Arts: [
      'Department of Economics & Post Graduate Research Center',
      'Political Science',
      'History',
      'Geography',
      'Marathi',
      'Hindi',
      'English',
      'Sanskrit'
    ],
    Science: [
      'Chemistry',
      'Botany',
      'Zoology',
      'Physics',
      'Mathematics'
    ],
    Commerce: ['Commerce'],
    'Professional Course': [
      'B.Sc.(Computer Science)',
      'B.B.A.(Computer Application)',
      'B.B.A.'
    ],
    Other: ['Physical Education']
  };

  return (
    <div className="antarang-wrapper">
      {/* 🔷 Antarang Masik Section */}
      <h2 className="antarang-heading">Antarang Masik</h2>
      <div className="accordion-container">
        {antarangData.map((item, index) => (
          <Card
            key={index}
            className="antarang-card mb-3 shadow-sm"
            data-aos="fade-right"
            data-aos-delay={index * 100}
          >
            <Card.Body className="d-flex align-items-center antarang-body">
              <a href={item.link} className="antarang-link" target="_blank" rel="noopener noreferrer">
                Antarang Masik {item.year}
              </a>
            </Card.Body>
          </Card>
        ))}

        <div className="extra-link">
          <a
            href="https://www.smbstcollege.com/uploads/page_files/Sahyadri_Antaranga_Colour_2018-19.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            Antarang photo 2018 - 2019
          </a>
        </div>
      </div>

      {/* 🔬 Science Monthly Magazines Section */}
      <h2 className="antarang-heading" style={{ marginTop: '60px' }}>Science Monthly Magazines</h2>
      <div className="accordion-container">
        {scienceData.map((item, index) => (
          <Card
            key={index}
            className="antarang-card mb-3 shadow-sm"
            data-aos="fade-left"
            data-aos-delay={index * 100}
          >
            <Card.Body className="d-flex align-items-center antarang-body">
              <a href={item.link} className="antarang-link" target="_blank" rel="noopener noreferrer">
                {item.title}
              </a>
            </Card.Body>
          </Card>
        ))}
      </div>

      {/* 📚 Department Knowledge Bank Section */}
      <h2 className="antarang-heading" style={{ marginTop: '60px' }}>Department Knowledge Bank</h2>
      <div className="accordion-container">
        {Object.entries(departmentData).map(([stream, departments], index) => (
          <Card
            key={index}
            className="antarang-card mb-3 shadow-sm"
            data-aos="fade-up"
            data-aos-delay={index * 100}
          >
            <Card.Body>
              <h5 style={{ color: '#3B8C47', fontWeight: 'bold', marginBottom: '10px' }}>{stream}</h5>
              <ul style={{ paddingLeft: '20px', marginBottom: 0 }}>
                {departments.map((dept, i) => (
                  <li key={i} style={{ fontSize: '16px', color: '#333', marginBottom: '5px' }}>{dept}</li>
                ))}
              </ul>
            </Card.Body>
          </Card>
        ))}
      </div>

      {/* 🌐 External Resources Section */}
      <h2 className="antarang-heading" style={{ marginTop: '60px' }}>External Resources</h2>
      <div className="accordion-container">
        <Card className="antarang-card mb-3 shadow-sm" data-aos="fade-up">
          <Card.Body className="d-flex align-items-center antarang-body">
            <a
              href="https://www.unipune.ac.in/knowledge-resource-center/"
              className="antarang-link"
              target="_blank"
              rel="noopener noreferrer"
              style={{ fontWeight: 'bold' }}
            >
              Jayakar Knowledge Resource Centre , Savitribai Phule Pune University, Pune (SPPU)
            </a>
          </Card.Body>
        </Card>

        <Card className="antarang-card mb-3 shadow-sm" data-aos="fade-up" data-aos-delay="100">
          <Card.Body className="d-flex align-items-center antarang-body">
            <a
              href="http://unipune.ac.in/SOL/"
              className="antarang-link"
              target="_blank"
              rel="noopener noreferrer"
              style={{ fontWeight: 'bold' }}
            >
              School of Open Learning (Distance Education Program)
            </a>
          </Card.Body>
        </Card>
      </div>
    </div>
  );
}
