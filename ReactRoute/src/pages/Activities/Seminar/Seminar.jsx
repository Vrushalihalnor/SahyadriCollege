import React, { useEffect } from 'react';
import { Card, Container } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import AOS from 'aos';
import 'aos/dist/aos.css';
import './Seminar.css';

const Seminar = () => {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  const seminarItems = [
    { title: 'Seminar on AI & ML - Jan 2024' },
    { title: 'National Conference on Research & Development' },
    { title: 'Workshop on Web Development - Feb 2024' },
    { title: 'Faculty Development Program - March 2024' }
  ];

  const programItems = [
    { title: 'Cultural Fest - April 2024' },
    { title: 'Sports Week - May 2024' },
    { title: 'Alumni Meet - June 2024' },
    { title: 'Induction Program for Freshers' }
  ];

  return (
    <div className="activities-wrapper">
      {/* Section 1: Seminar */}
      <h2 className="activities-heading">Seminar / Conference / Workshop</h2>
      <Container className="activities-list">
        {seminarItems.map((item, index) => (
          <Card
            key={index}
            className="activities-card"
            data-aos="fade-up"
            data-aos-delay={index * 100}
          >
            <Card.Body className="activities-card-body">
              {index + 1}. {item.title}
            </Card.Body>
          </Card>
        ))}
      </Container>

      {/* Section 2: Programs */}
      <h2 className="activities-heading mt-5">Programs / Events</h2>
      <Container className="activities-list">
        {programItems.map((item, index) => (
          <Card
            key={index}
            className="activities-card"
            data-aos="fade-up"
            data-aos-delay={index * 100}
          >
            <Card.Body className="activities-card-body">
              {index + 1}. {item.title}
            </Card.Body>
          </Card>
        ))}
      </Container>
    </div>
  );
};

export default Seminar;
