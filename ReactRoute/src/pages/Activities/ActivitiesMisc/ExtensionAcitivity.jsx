import React from "react";
import "./ExtensionAcitivity.css";

const extensionData = [
  {
    title: "1) Fit India Movement",
    description:
      "Fit India Movement was organized in our college on the occasion of National Sports Day. Teaching, non-teaching staff and college students spontaneously participated on large scale in this programme. All participants walked minimum 10,000 steps and this made the programme grand success.",
  },
  {
    title: "2) Football Mission: One Million",
    description:
      "On 29 Sept 2017 department has organized “Football Mission- One Million” in the college. The aim of the programme was to raise awareness among students about football game.",
  },
  {
    title: "3) River Cleaning Activity",
    description:
      "River cleaning activity organized by Dept. Of Zoology at Sangamner.",
  },
  {
    title: "4) HB Checking Camp",
    description:
      "HB Checking Camp organized by Dept. Of Zoology at Pimpalgaon kaijala.",
  },
  {
    title: "5) Yoga Extension Activity",
    description:
      "Conducted by Dr. Kamal Dhakane and Shri. Kadlag S.P.",
  },
];

const campTable = [
  {
    year: "2013-14",
    name: "Vanaspaticha Mahatva",
    duration: "29-08-2013",
    place: "Shendi, Bhandardara",
    participants: 39,
  },
  {
    year: "2014-15",
    name: "Vanaspaticha Mahatva",
    duration: "21-08-2014",
    place: "Shendi, Bhandardara",
    participants: 33,
  },
  {
    year: "2015-16",
    name: "Vayasthapan ani Yogasana",
    duration: "26-08-2015",
    place: "Toranmal, Satana",
    participants: 45,
  },
  {
    year: "2016-17",
    name: "Vayasthapan ani Yogasana",
    duration: "18-08-2016",
    place: "Toranmal, Satana",
    participants: 37,
  },
  {
    year: "2017-18",
    name: "Vayasthapan ani Yogasana",
    duration: "17-08-2017",
    place: "Toranmal, Satana",
    participants: 25,
  },
  {
    year: "2018-19",
    name: "Vayasthapan ani Yogasana",
    duration: "09-08-2018",
    place: "Toranmal, Satana",
    participants: 29,
  },
  {
    year: "2019-20",
    name: "Vayasthapan ani Yogasana",
    duration: "01-08-2019",
    place: "Toranmal, Satana",
    participants: 33,
  },
];

const historyTable = [
  {
    no: 1,
    title: "Swachhta Bharat Abhiyan",
    date: "19/08/2017",
    organized: "Miss. Thombare S.A.",
    participants: "42 Students",
  },
  {
    no: 2,
    title: "Read the Modilipli document",
    date: "21/08/2017",
    organized: "Dr. Dhone N.S.",
    participants: "01 Students",
  },
  {
    no: 3,
    title: "Visit to kundwan Vruddhashram",
    date: "10/09/2017",
    organized: "Miss. Thombare S.A.",
    participants: "07 Students",
  },
  {
    no: 4,
    title: "Subhedari Vadyakaran NSS Program officer",
    date: "30/12/2017",
    organized: "Dr. Rajdeo T.S.",
    participants: "120 Students",
  },
  {
    no: 5,
    title: "Historic Places of Nergoori Fort Cleaning",
    date: "10/01/2018",
    organized: "Miss. Thombare S.A.",
    participants: "44 Students",
  },
  {
    no: 6,
    title: "Plantation (Satphata, Tal-Sangamner)",
    date: "11/01/2018",
    organized: "Miss. Thombare S.A.",
    participants: "40 Students",
  },
  {
    no: 7,
    title: "Rakhin Bandhan celebrated by going to the community",
    date: "26/08/2018",
    organized: "Miss. Thombare S.A.",
    participants: "35 Students",
  },
  {
    no: 8,
    title: "Plastic Mukt Abhiyan",
    date: "27/09/2018",
    organized: "Miss. Thombare S.A.",
    participants: "20 Students",
  },
  {
    no: 9,
    title: "Vriksharopan And Vrukshasamvardhan Din",
    date: "01/07/2019",
    organized: "Miss. Thombare S.A.",
    participants: "35 Students",
  },
  {
    no: 10,
    title: "Nad Swachhta Abhiyan",
    date: "15/09/2019",
    organized: "Miss. Thombare S.A.",
    participants: "47 Students",
  },
  {
    no: 11,
    title: "Kalashever Mandir Parisar Swachhata",
    date: "15/09/2019",
    organized: "Miss. Thombare S.A. & Dr. Mandlik S.N.",
    participants: "24 Students",
  },
];

export default function ExtensionActivity() {
  return (
    <div className="extension-container">
      <h2 className="extension-title">Extension Activities</h2>

      <div className="extension-list">
        {extensionData.map((item, index) => (
          <div key={index} className="extension-item">
            <strong>{item.title}</strong>
            <p>{item.description}</p>
          </div>
        ))}
      </div>

      <h3 className="extension-subheading">Extension Camp Activities</h3>
      <table className="extension-table">
        <thead>
          <tr>
            <th>Sr. No</th>
            <th>Year</th>
            <th>Name of Activity</th>
            <th>Duration</th>
            <th>Place</th>
            <th>Participants</th>
          </tr>
        </thead>
        <tbody>
          {campTable.map((row, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              <td>{row.year}</td>
              <td>{row.name}</td>
              <td>{row.duration}</td>
              <td>{row.place}</td>
              <td>{row.participants}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3 className="extension-subheading">Extension Social Activity (Department of History)</h3>
      <table className="extension-table">
        <thead>
          <tr>
            <th>Sr. No</th>
            <th>Activity Title</th>
            <th>Date</th>
            <th>Organized</th>
            <th>Participants</th>
          </tr>
        </thead>
        <tbody>
          {historyTable.map((row) => (
            <tr key={row.no}>
              <td>{row.no}</td>
              <td>{row.title}</td>
              <td>{row.date}</td>
              <td>{row.organized}</td>
              <td>{row.participants}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
