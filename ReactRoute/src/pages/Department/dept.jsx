import React, { useEffect } from 'react';
import './dept.css';
import { Card } from 'react-bootstrap';
import AOS from 'aos';
import 'aos/dist/aos.css';

const departmentData = {
  Arts: [
    'Department of Economics & Post Graduate Research Center',
    'Political Science',
    'History',
    'Geography',
    'Marathi',
    'Hindi',
    'English',
    'Sanskrit',
  ],
  Science: ['Chemistry', 'Botany', 'Zoology', 'Physics', 'Mathematics'],
  Commerce: ['Commerce'],
  'Professional Course': [
    'B.Sc.(Computer Science)',
    'B.B.A.(Computer Application)',
    'B.B.A.',
  ],
  Other: ['Physical Education'],
};

export default function Departments() {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  return (
    <div className="dept-knowledge-wrapper">
      <h2 className="dept-heading">Department Knowledge Bank</h2>
      <div className="dept-accordion-container">
        {Object.entries(departmentData).map(([stream, departments], index) => (
          <Card
            key={index}
            className="dept-card mb-3 shadow-sm"
            data-aos="fade-up"
            data-aos-delay={index * 100}
          >
            <Card.Body>
              <h5 className="dept-stream">{stream}</h5>
              <ul className="dept-list">
                {departments.map((dept, i) => (
                  <li key={i} className="dept-item">{dept}</li>
                ))}
              </ul>
            </Card.Body>
          </Card>
        ))}
      </div>
    </div>
  );
}
