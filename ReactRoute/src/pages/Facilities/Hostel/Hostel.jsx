import React, { useEffect } from 'react';
import { Card, Container, Row, Col } from 'react-bootstrap';
import AOS from 'aos';
import 'aos/dist/aos.css';
import './Hostel.css';
import PhotoGallery from '../Components/PhotoGallery';

const Hostel = () => {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  const committeeMembers = [
    'Hon. Mr. B. R. Gawande',
    'Principal Dr. D.D. Patil',
    'Prof. B. K. Shinde',
    'Prof. S. D. Nawale',
    'Prof. Dr. K. R. Dhakane',
    'Prof. P. B. Sable',
    'Prof. B. D. Dalvi',
    'Smt. S. S. Vade',
    'Smt. G. N. Dighe',
  ];

  const galleryImages = [
    { src: '/images/hostel1.jpg', caption: 'Hostel Front View' },
    { src: '/images/hostel2.jpg', caption: 'Dormitory Area' },
    { src: '/images/hostel3.jpg', caption: 'Dining Hall' },
    { src: '/images/hostel4.jpg', caption: 'Common Room' },
  ];

  return (
    <div className="hostel-section">
      <h2 className="hostel-title">About Tarabai Shinde Girls Hostel</h2>
      <hr className="hostel-line" />
      <p className="hostel-description">
        Tarabai Shinde (1850–1910) was a feminist activist who protested patriarchy and caste in 19th century India.
        She is known for her published work, <i>Stri Purush Tulana</i> ("A Comparison Between Women and Men"),
        originally published in Marathi in 1882. The pamphlet is a critique of upper-caste patriarchy and is often
        considered the first modern Indian feminist text. It challenged Hindu religious scriptures as a source of
        women’s oppression—a view that remains debated even today.
      </p>

      <div className="committee-section">
        <h4 className="committee-title">Hostel Committee:</h4>
        <Container className="committee-grid mt-4">
          <Row>
            {committeeMembers.map((member, idx) => (
              <Col key={idx} xs={12} sm={6} md={4} className="mb-4">
                <Card className="committee-card shadow-sm" data-aos="fade-up">
                  <Card.Body className="text-center">
                    <Card.Text className="committee-name">
                      {idx + 1}. {member}
                    </Card.Text>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </div>

      {/* Facilities Section */}
      <div className="facility-section mt-5">
        <Container>
          <Row>
            <Col md={12} className="mb-4">
              <div className="facility-card p-4 shadow-sm rounded" data-aos="fade-up">
                <h5 className="facility-heading">Facilities:</h5>
                <ul className="facility-list">
                  <li>
                    <i className="fas fa-bed facility-icon"></i> Rooms:
                    <ul>
                      <li>3 Seated</li>
                      <li>4 Seated</li>
                    </ul>
                  </li>
                  <li><i className="fas fa-bath facility-icon"></i> Bathroom for Separate Wing</li>
                  <li><i className="fas fa-toilet facility-icon"></i> Toilet For Separate wing</li>
                  <li><i className="fas fa-shield-alt facility-icon"></i> Security Guard - 24 Hours</li>
                  <li><i className="fas fa-football-ball facility-icon"></i> Sports Ground Available</li>
                  <li><i className="fas fa-dumbbell facility-icon"></i> Gym Available for Girls</li>
                  <li><i className="fas fa-tv facility-icon"></i> T.V</li>
                  <li><i className="fas fa-bolt facility-icon"></i> Generator Facility Available - 24 hours</li>
                  <li><i className="fas fa-tint facility-icon"></i> Aqua Water (Cooler)</li>
                  <li><i className="fas fa-phone facility-icon"></i> Landline Phone (Incoming Only)</li>
                  <li><i className="fas fa-wifi facility-icon"></i> WiFi - 24 Hours</li>
                  <li><i className="fas fa-fire-extinguisher facility-icon"></i> Fire Extinguisher</li>
                  <li><i className="fas fa-female facility-icon"></i> Sanitary Napkin Vending Machine</li>
                  <li><i className="fas fa-trash-alt facility-icon"></i> Sanitary Napkin Disposal Machine</li>
                  <li><i className="fas fa-comment facility-icon"></i> Complaint Box</li>
                  <li><i className="fas fa-broom facility-icon"></i> Daily Hostel Cleaning</li>
                </ul>
              </div>
            </Col>

            <Col md={12} className="mb-4">
              <div className="facility-card p-4 shadow-sm rounded" data-aos="fade-up">
                <h5 className="facility-heading">Furniture:</h5>
                <ul className="facility-list">
                  <li><i className="fas fa-bed facility-icon"></i> Bed</li>
                  <li><i className="fas fa-chair facility-icon"></i> Chair</li>
                  <li><i className="fas fa-table facility-icon"></i> Table</li>
                  <li><i className="fas fa-archive facility-icon"></i> Cupboard</li>
                  <li><i className="fas fa-utensils facility-icon"></i> Dining Hall Table</li>
                </ul>
              </div>
            </Col>

            <Col md={12} className="mb-4">
              <div className="facility-card p-4 shadow-sm rounded" data-aos="fade-up">
                <h5 className="facility-heading">Electricity and Water:</h5>
                <ul className="facility-list">
                  <li><i className="fas fa-lightbulb facility-icon"></i> Tube Light</li>
                  <li><i className="fas fa-hot-tub facility-icon"></i> Hot Water</li>
                  <li><i className="fas fa-fan facility-icon"></i> Fan</li>
                </ul>
              </div>
            </Col>

            <Col md={12}>
              <div className="facility-card p-4 shadow-sm rounded" data-aos="fade-up">
                <h5 className="facility-heading">Mess:</h5>
                <ul className="facility-list">
                  <li><i className="fas fa-check-circle facility-icon"></i> Compulsory for all girls</li>
                  <li><i className="fas fa-utensils facility-icon"></i> Lunch and Dinner (No Breakfast and Tea)</li>
                </ul>
              </div>
            </Col>
          </Row>
        </Container>
      </div>

      {/* Gallery */}
      <div className="hostel-gallery mt-5">
        {/* <h4 className="gallery-heading">Photo Gallery</h4> */}
        {/* <hr className="gallery-line" /> */}
        <Container>
          <Row>
           <PhotoGallery/>
          </Row>
        </Container>
      </div>
    </div>
  );
};

export default Hostel;
