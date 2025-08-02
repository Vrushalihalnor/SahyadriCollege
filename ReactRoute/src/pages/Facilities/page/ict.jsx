import React from "react";
import "./Canteen.css";// Reusing styles
import PhotoGallery from "../Components/PhotoGallery";

export default function ICTInfrastructure() {
  const ictData = [
    [1, "Total Computers", "217", "200"],
    [2, "Total Laptop", "03", "06"],
    [3, "Campus Network", "Broadband connection with LAN in office, Library, Laboratory and campus with Wi-Fi", "Broadband connection with LAN in office, Library, Laboratory and campus with Wi-Fi"],
    [4, "Internet Facility", "100 Mbps high speed leased line internet connection", "100 Mbps high speed leased line internet connection"],
    [5, "Computer laboratory/centers", "11", "11"],
    [6, "ICT classrooms", "12", "12"],
    [7, "Printers", "37", "37"],
    [8, "Scanners", "07", "08"],
    [9, "e-Journals", "6000", "10000+"],
    [10, "e-Books", "3135000", "3135000+"],
    [11, "Language Laboratory", "01", "01"],
    [12, "Number of Books in Central Library", 
        <>
          a. Text Book: 16492<br />
          b. Reference Book: 23443
        </>, 
        <>
          a. Text Book: 23375<br />
          b. Reference Book: 26438
        </>
    ],
    [13, "Number of LCD Projectors", "16", "33"],
    [14, "Book Scanner", "02", "02"],
    [15, "Green Screen with Frame", "00", "01"],
    [16, "Webcam", "00", "02"],
    [17, "LCD", "00", "00"]
  ];

  return (
    <div className="committee-container">
      <h2 className="committee-title">About ICT Infrastructure</h2>
      <hr className="underline" />

      {/* ICT Table */}
      <div className="card-section">
        <h4 className="card-heading">Comparative Chart Showing Updates of ICT Facilities</h4>
        <div className="table-container">
          <table className="committee-table">
            <thead>
              <tr>
                <th>Sr. No.</th>
                <th>Facility</th>
                <th>Previous</th>
                <th>Current</th>
              </tr>
            </thead>
            <tbody>
              {ictData.map(([sr, facility, prev, current], index) => (
                <tr key={index}>
                  <td>{sr}</td>
                  <td>{facility}</td>
                  <td>{prev}</td>
                  <td>{current}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <PhotoGallery/>
    </div>
  );
}
