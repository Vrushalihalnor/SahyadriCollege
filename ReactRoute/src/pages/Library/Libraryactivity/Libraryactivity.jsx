import React, { useEffect } from 'react';
import './LibraryActivity.css';
import { Container, Row, Col } from 'react-bootstrap';
import AOS from 'aos';
import 'aos/dist/aos.css';

const activities = [
  {
    title: 'Book Exhibitions',
    description: 'Our library hosts engaging book exhibitions to showcase new and noteworthy titles.',
    image: '/Libraryactivity.jsx',
  },
  {
    title: 'Reading Competitions',
    description: 'Students participate in reading challenges that inspire a lifelong love of literature.',
    image: '/Libraryactivity5.jpg',
  },
  {
    title: 'Author Meetups',
    description: 'Live interactions with authors foster deeper insights and connections to books.',
    image: '/Libraryactivity3.jpg',
  },
  {
    title: 'Digital Orientations',
    description: 'Workshops on digital resources enhance students’ research and information skills.',
    image: '/Libraryactivity4.jpg',
  },
];

export default function LibraryActivity() {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  return (
    <div className="library-activity-section">
      <Container className="py-5">
        <h1 className="section-heading text-center mb-5" data-aos="fade-down">
          Library Activities
        </h1>
        {activities.map((activity, index) => {
          const isEven = index % 2 === 0;
          return (
            <Row className="align-items-center mb-5" key={index}>
              {isEven ? (
                <>
                  <Col md={6} data-aos="fade-left">
                    <img
                      src={activity.image}
                      alt={activity.title}
                      className="img-fluid rounded library-image"
                    />
                  </Col>
                  <Col md={6} data-aos="fade-right">
                    <h2 className="library-title">{activity.title}</h2>
                    <p className="library-description">{activity.description}</p>
                  </Col>
                </>
              ) : (
                <>
                  <Col md={6} data-aos="fade-right">
                    <h2 className="library-title">{activity.title}</h2>
                    <p className="library-description">{activity.description}</p>
                  </Col>
                  <Col md={6} data-aos="fade-left">
                    <img
                      src={activity.image}
                      alt={activity.title}
                      className="img-fluid rounded library-image"
                    />
                  </Col>
                </>
              )}
            </Row>
          );
        })}
      </Container>
    </div>
  );
}
