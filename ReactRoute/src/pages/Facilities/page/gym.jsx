import React from "react";
import "./Canteen.css"; // Reuse the same styles
import PhotoGallery from "../Components/PhotoGallery";

export default function GymFacility() {
  const gymFacilities = [
    { sr: 1, facility: "Gymnasium Hall", size: "11.75m X 10.15m" },
    { sr: 2, facility: "Office", size: "7.77m X 3.14m" },
    { sr: 3, facility: "Store Room", size: "7.4m X 3.00m" },
    { sr: 4, facility: "Changing room", size: "3.3m X 3.15m" }
  ];

  return (
    <div className="committee-container">
      <h2 className="committee-title">About Gym</h2>
      <hr className="underline" />

      {/* Introduction Section */}
      <div className="card-section">
        <p className="card-body intro-line">
          The college has a fully equipped and spacious Gymnasium with modern equipment.
        </p>
        <p className="card-body intro-line">
          The fitness zone is open to both students and staff in the morning and evening. Infrastructure of Gym is as follows:
        </p>
      </div>

      {/* Gym Facility Table */}
      <div className="card-section">
        <h4 className="card-heading">Gym Infrastructure</h4>
        <div className="table-container">
          <table className="committee-table">
            <thead>
              <tr>
                <th>Sr. No.</th>
                <th>Facility</th>
                <th>Size</th>
              </tr>
            </thead>
            <tbody>
              {gymFacilities.map((item) => (
                <tr key={item.sr}>
                  <td>{item.sr}</td>
                  <td>{item.facility}</td>
                  <td>{item.size}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Equipment Description */}
      <div className="card-section">
        <h4 className="card-heading">Equipment Available</h4>
        <p className="card-body intro-line">
          Gymnasium is equipped with modern equipment like Treadmill, 16 station Multi-weighing Machine, Spinning cycle, Cable crossover machine, High plate pulley, chest benches, weight plates, station exercise machines, gym mirrors, dumbbells, chest bar, and arm bar.
        </p>
      </div>
      <div><PhotoGallery/></div>
    </div>
  );
}
