import React from "react";
import "./Canteen.css";
import PhotoGallery from "../Components/PhotoGallery";

const ParkingFacility = () => {
  const facilities = [
    "Cycle Stand Facility",
    "Two Wheeler Parking Facility",
    "Car Parking Facility"
  ];

  return (
    <div>
    <div className="parking-container">
      <h4 className="parking-heading">About Parking</h4>
      <hr className="parking-line" />

      <ul className="parking-list">
        {facilities.map((item, index) => (
          <li key={index}>
            {index + 1}) {item}
          </li>
        ))}

      </ul>
   
  
    </div>
    <PhotoGallery/>
    </div>
  );
};

export default ParkingFacility;
