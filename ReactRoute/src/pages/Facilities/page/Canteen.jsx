import React from "react";
import "./Canteen.css";
import PhotoGallery from "../Components/PhotoGallery";

export default function CanteenCommittee() {
  const committeeMembers = [
    { sr: 1, name: "Prin. Dr. Dinanath Patil", designation: "Chair Person" },
    { sr: 2, name: "Prof. Namdev Dhone", designation: "Chairman" },
    { sr: 3, name: "Dr. Shobha Rahane", designation: "Member" }
  ];

  const menuItems = [
    ["Tea", 5], ["Milk", 10], ["Coffee", 10], ["Special Tea", 10], ["Lemon Tea", 5],
    ["Vada Pav", 10], ["Pav Vada", 10], ["Kanda bhaje", 15], ["Gol bhaje", 15], ["Batata Bhaje", 15],
    ["Poha", 10], ["Upama", 10], ["Oli Bhel", 10], ["Shev Puri", 15], ["Idali Chattni", 15],
    ["Idali Sambar", 20], ["Misal", 35], ["Rassa Vada", 25], ["Puri Bhaji", 25],
    ["Pav Bhaji", 25], ["Dabeli", 10], ["Veg Sandvith", 15], ["Sabudana Khichadi", 20],
    ["Sabudana vada", 20], ["Vada Sambar", 20], ["Jevan Thali", 100]
  ];

  const hygieneRules = [
    "Empty trash bins.",
    "Clean – keep yourself and work areas clean.",
    "Separate – keep raw meat and other raw animal products away from other foods.",
    "Cook – always properly cook and prepare foods.",
    "Chill – store foods appropriately both before and after cooking.",
    "Maintain the general cleanliness of the kitchen.",
    "Disposing of food scraps properly and removing crumbs.",
    "Wiping counters clean with soap and water and sanitize with a disinfectant.",
    "Sweeping and wet mopping floors to remove food.",
    "Cleaning all surfaces, including counter tops, faucets, handles and knobs, refrigerator handles, stoves/ovens, other appliances.",
    "Do not store garbage in the food preparation area. If possible, store garbage in a cold place to prevent bacteria growth and pest infestation.",
    "Inspect kitchen for signs of microbiological growth such as mould, slime, and fungi. Clean the affected area appropriately.",
    "Inspect the kitchen for any plumbing leaks. Notify your supervisor to get it repaired."
  ];

  const half = Math.ceil(menuItems.length / 2);
  const firstCol = menuItems.slice(0, half);
  const secondCol = menuItems.slice(half);

  return (
    <div className="committee-container">
      <h2 className="committee-title">About Canteen</h2>
      <hr className="underline" />

      {/* Committee Members */}
      <div className="card-section">
        <h4 className="card-heading">Canteen Committee</h4>
        <div className="table-container">
          <table className="committee-table">
            <thead>
              <tr>
                <th>Sr. No.</th>
                <th>Name</th>
                <th>Designation</th>
              </tr>
            </thead>
            <tbody>
              {committeeMembers.map((member) => (
                <tr key={member.sr}>
                  <td>{member.sr}</td>
                  <td>{member.name}</td>
                  <td>{member.designation}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Canteen Menu */}
      <div className="card-section">
        <h4 className="card-heading">Sahyadri College Canteen Menu List</h4>
        <div className="table-container">
          <table className="committee-table">
            <thead>
              <tr>
                <th>Menu</th>
                <th>Rate (Rs.)</th>
                <th>Menu</th>
                <th>Rate (Rs.)</th>
              </tr>
            </thead>
            <tbody>
              {firstCol.map((item, index) => (
                <tr key={index}>
                  <td>{item[0]}</td>
                  <td>{item[1]}</td>
                  <td>{secondCol[index]?.[0] || ""}</td>
                  <td>{secondCol[index]?.[1] || ""}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Canteen Hygiene Rules */}
      <div className="card-section">
        <h4 className="card-heading">Canteen Hygiene Rules</h4>
        <div className="card-body">
          <p className="intro-line">
            <strong><em>Canteen Kitchen items to clean throughout every cooking shift:</em></strong>
          </p>
          <ol className="hygiene-list">
            {hygieneRules.map((rule, idx) => (
              <li key={idx}>{rule}</li>
            ))}
          </ol><PhotoGallery/>
        </div>
      </div>
    </div>
  );
}
