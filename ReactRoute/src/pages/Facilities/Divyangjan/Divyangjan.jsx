import React, { useEffect } from 'react';
import { Card, Container, Row, Col } from 'react-bootstrap';
import AOS from 'aos';
import 'aos/dist/aos.css';
import './Divyangjan.css';
import PhotoGallery from '../Components/PhotoGallery';

const Divyangjan = () => {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  const facilities = [
    'Physical facilities',
    'Provision for lift',
    'Ramp / Rails',
    'Braille Software/facilities',
    'Rest Rooms',
    'Scribes for examination',
    'Special skill development for differently abled students'
  ];

  const galleryImages = [
    {
      src: '/images/ramp1.jpg',
      caption: 'Ramp Access - Entrance',
    },
    {
      src: '/images/ramp2.jpg',
      caption: 'Scooter Ramp',
    },
    {
      src: '/images/ramp3.jpg',
      caption: 'Accessible Pathway',
    },
    {
      src: '/images/wheelchair.jpg',
      caption: 'Wheelchair Facility',
    }
  ];

  return (
    <div className="divyang-section mt-5">
      <h3 className="divyang-heading">Differently Abled (Divyangjan) Facilities :</h3>
      <hr className="divyang-line" />

      <ul className="divyang-list">
        {facilities.map((item, index) => (
          <li key={index} className="list-card" data-aos="fade-up">
            <strong>{index + 1}. {item}</strong>
          </li>
        ))}
      </ul>

      <div className="divyang-gallery mt-5">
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

export default Divyangjan;
