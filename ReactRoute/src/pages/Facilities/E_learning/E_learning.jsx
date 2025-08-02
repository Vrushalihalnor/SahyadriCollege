import React, { useEffect } from 'react';
import { Card, Container, Row, Col } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import AOS from 'aos';
import 'aos/dist/aos.css';
import './E_learning.css';
import PhotoGallery from '../Components/PhotoGallery';

const E_learning = () => {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  const resources = [
    { title: 'E content Learning Module', url: 'http://eclm.unipune.ac.in/topics.aspx' },
    { title: 'UG/PG MOOC', url: 'https://www.mooc.org/' },
    { title: 'e-PG Pathshala', url: 'https://epgp.inflibnet.ac.in/' },
    { title: 'e-Content courseware in UG subjects', url: 'http://cec.nic.in/' },
    { title: 'SWAYAMPRABHA', url: 'https://www.swayamprabha.gov.in/' },
    { title: 'CEC-UGC YouTube channel', url: 'https://www.youtube.com/user/cecedusat' },
    { title: 'National Digital Library', url: 'https://ndl.iitkgp.ac.in/' },
    { title: 'Shodhganga', url: 'https://shodhganga.inflibnet.ac.in/' },
    { title: 'e-Shodh Sindhu', url: 'https://ess.inflibnet.ac.in/' },
    { title: 'Vidwan', url: 'https://vidwan.inflibnet.ac.in/' },
    { title: 'Directory of Open Access Journals (DOAJ)', url: 'https://doaj.org/' },
    { title: 'Directory of Open Access Books (DOAB)', url: 'https://www.doabooks.org/' }
  ];

  const galleryImages = [
    { src: 'https://picsum.photos/id/1015/400/300', caption: 'Computer Lab - Oct 2023' },
    { src: 'https://picsum.photos/id/1016/400/300', caption: 'Classroom Session' },
    { src: 'https://picsum.photos/id/1011/400/300', caption: 'Guest Lecture' },
    { src: 'https://picsum.photos/id/1015/400/300', caption: 'Computer Lab - Oct 2023' },
    { src: 'https://picsum.photos/id/1016/400/300', caption: 'Classroom Session' },
    { src: 'https://picsum.photos/id/1011/400/300', caption: 'Guest Lecture' },
    { src: 'https://picsum.photos/id/1015/400/300', caption: 'Computer Lab - Oct 2023' },
    { src: 'https://picsum.photos/id/1016/400/300', caption: 'Classroom Session' },
    { src: 'https://picsum.photos/id/1011/400/300', caption: 'Guest Lecture' }
  ];

  return (
    <div className="antarang-wrapper">
      <h2 className="antarang-heading" style={{ marginTop: '60px' }}>
        E-Learning Resources for Students
      </h2>

      <div className="accordion-container">
        {resources.map((item, index) => (
          <Card
            key={index}
            className="antarang-card mb-3 shadow-sm"
            data-aos="fade-up"
            data-aos-delay={index * 100}
          >
            <Card.Body className="d-flex align-items-center antarang-body">
              <a
                href={item.url}
                className="antarang-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                {index + 1}. {item.title}
              </a>
            </Card.Body>
          </Card>
        ))}
      </div>

      {/* 📸 Photo Gallery Section */}
      <div className="photo-gallery mt-5">
        {/* <h3 className="gallery-heading">Photo Gallery</h3>
        <hr className="gallery-line" /> */}
        <Container>
          <Row>
           <PhotoGallery/>
          </Row>
        </Container>
      </div>
    </div>
  );
};

export default E_learning;
