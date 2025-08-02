import React from 'react';
import { Card, Container, Row, Col } from 'react-bootstrap';
import './PhotoGallery.css';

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

const PhotoGallery = () => (
  <div className="photo-gallery mt-5">
    <h3 className="gallery-heading">Photo Gallery</h3>
    <hr className="gallery-line" />
    <Container>
      <Row>
       {galleryImages.map((img, idx) => (
                     <Col key={idx} xs={12} sm={6} md={4} className="mb-4">
                       <Card className="gallery-card shadow-sm" data-aos="zoom-in">
                         <Card.Img variant="top" src={img.src} className="gallery-image" />
                         <Card.Body>
                           <Card.Text className="text-center text-muted small">
                             {img.caption}
                           </Card.Text>
                         </Card.Body>
                       </Card>
                     </Col>
                   ))}
      </Row>
    </Container>
  </div>
);

export default PhotoGallery;
