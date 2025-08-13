import React from "react";
import "./Sports.css"; // Reusing the existing CSS for design consistency
const campData = {
  "2022-2023": [
    {
      nameOfCamp: "CATC Camp",
      place: "PVP College Loni, Rahata",
      date: "09 June to 18 June 2022",
      distance: "55 KM",
      duration: "10 Days",
      volunteers: 430,
    },
    {
      nameOfCamp: "CATC Camp",
      place: "BTR Defense Area, Ahmednagar",
      date: "13 August to 20 August 2022",
      distance: "70 KM",
      duration: "08 Days",
      volunteers: 390,
    },
    {
      nameOfCamp: "TSC Camp 210",
      place: "Aurangabad",
      date: "06 July to 15 July 2022",
      distance: "180 KM",
      duration: "10 Days",
      volunteers: 100,
    },
    {
      nameOfCamp: "TSC Camp 211",
      place: "Aurangabad",
      date: "16 July to 25 July 2022",
      distance: "180 KM",
      duration: "10 Days",
      volunteers: 100,
    },
    {
      nameOfCamp: "B and C Cert. Exam Preparation and Practical Guidance Camp",
      place: "SMBST College, Sangamner",
      date: "04 Jan. to 06 Jan. 2023",
      distance: "0 KM",
      duration: "03 Days",
      volunteers: 40,
    },
  ],
  "2023-2024": [
    {
      nameOfCamp: "State Level CATC Camp",
      place: "PVP College, Loni",
      date: "20 Aug to 29 August 2023",
      distance: "70 KM",
      duration: "10 Days",
      volunteers: 460,
    },
    {
      nameOfCamp: "State Level CATC Camp",
      place: "PVP College, Loni",
      date: "09 Sep to 18 Sep 2023",
      distance: "70 KM",
      duration: "10 Days",
      volunteers: 253,
    },
    {
      nameOfCamp: "B and C Cert. Exam Preparation and Practical Guidance Camp",
      place: "Sangamner College, Sangamner",
      date: "05 Oct. 2023 to 06 Oct. 2023",
      distance: "1 KM",
      duration: "02 Days",
      volunteers: 105,
    },
    {
      nameOfCamp: "National Level RTAC Camp",
      place: "Gwalior Military, Madhya Pradesh",
      date: "04 Oct. to 12 Oct. 2023",
      distance: "936.8 KM",
      duration: "12 Days",
      volunteers: 250,
    },
  ],};const scholarshipData = [
  {
    srNo: 1,
    name: "Cadet Welfare Society Scholarship",
    date: "25 Jul",
    noOfCadets: "1000 (250 Rural)",
    eligibility: [
      "Rs. 6,000/- Per Cadet",
      "XII pass/2nd yr of diploma/Polytechnic if NCC not available at 10+2 level in the preceding academic yr.",
      "Class XI students based on class X grades.",
      "5% marks relaxation for SC/ST/OBC Cadets.",
      "5% marks concession for J & K, NER, Sikkim.",
      "Bonus of 10% marks to SC/ST/OBC Candidates.",
      "Should have completed at least 1 year in NCC with 80% attendance and good discipline."
    ],
    documents: [
      "Application form (diff forms for Gen & Rural/Disturbed areas)",
      "Mark Sheet – True Copy",
      "NCC Certificates – True Copy",
      "Income Declaration – True Copy",
      "Caste Cert – True Copy",
      "Enrolment Form – Xerox"
    ]
  },
  {
    srNo: 2,
    name: "Best Cadet Award Scholarship",
    date: "01 Aug",
    noOfCadets: "-",
    eligibility: [
      "Rs. 3,000/- for Best Cadet & 2,000/- for Second Best Cat.",
      "Should be II/III rd year Cadet.",
      "Should have attended one camp.",
      "Should not have won award previously.",
      "Written Test (GK & Service Subject)",
      "Individual drill test",
      "Firing",
      "Interview"
    ],
    documents: [
      "Application Form",
      "Academic Cert – True Copy",
      "NCC Cert – True Copy",
      "NCC Exam Cert – True Copy",
      "Social Service Cert – True Copy",
      "Cert From ANO – % Attendance"
    ]
  },
  {
    srNo: 3,
    name: "Shyam Benegal Scholarship",
    date: "01 Sep",
    noOfCadets: "-",
    eligibility: [
      "Rs. 10,000/- Per Cadet",
      "Corpus amount Rs. 2,57,000/-",
      "Must be in 2nd year of service in SD/SW.",
      "'B' Certificate holder with 'A' grading.",
      "Must have attended 75% parades.",
      "Min 50% marks in last academic final exam.",
      "Must not be in receipt of any other scholarship from NCC."
    ],
    documents: [
      "Application Form",
      "Academic Cert – True Copy",
      "NCC Cert – True Copy",
      "NCC Exam Cert – True Copy",
      "Social Service Cert – True Copy",
      "Cert From ANO – % Attendance"
    ]
  },
  {
    srNo: 4,
    name: "Chief Minister’s Scholarship",
    date: "01 September",
    noOfCadets: "-",
    eligibility: [
      "Corpus amount Rs. 31,12,000/-",
      "Rs. 2,000/- Per Cadet",
      "Must be in 2nd year of service in SD/SW.",
      "Minimum 'B' Certificate holder",
      "Must have attended 75% parades.",
      "Min 50% marks in last academic final exam.",
      "Must not be in receipt of any other scholarship from NCC.",
      "Should be recommended by OC/CO and Group Cdr.",
      "Income of parents should not exceed Rs. 2,00,000/- per annum."
    ],
    documents: [
      "Application Form",
      "Academic Cert – True Copy",
      "NCC Cert – True Copy",
      "NCC Exam Cert – True Copy",
      "Social Service Cert – True Copy",
      "Cert From ANO – % Attendance",
      "Income Cert duly attested"
    ]
  }
];
const scholarship = [
  {
    srNo: 1,
    name: "Cadet Welfare Society Scholarship",
    date: "25 Jul",
    cadets: "1000 (250 Rural)",
    eligibility: [
      "Rs. 6,000/- Per Cadet",
      "XII pass/2nd yr of graduation/diploma in Polytechnic if NCC not available at 10+2 level in the preceding academic yr.",
      "Class XI cet eligible based on grades in class X exam in preceding yr.",
      "5% marks relaxation to SC/ST/OBC Cadets.",
      "5% marks concession to cadets belonging to J & K, NER, Sikkim.",
      "Bonus of 10% marks to SC/ST/OBC Candidates.",
      "Should have done/completed at least one year in NCC with 80% attendance and exemplary discipline."
    ],
    documents: [
      "Application form (Diff forms for Gen & Rural/Disturbed areas)",
      "Mark Sheet – True Copy",
      "NCC Certificates – True Copy",
      "Income Declaration – True Copy",
      "Caste Cert – True Copy",
      "Enrolment Form – Xerox"
    ]
  },
  {
    srNo: 2,
    name: "Best Cadet Award Scholarship",
    date: "01 Aug",
    cadets: "-",
    eligibility: [
      "Rs. 3,000/- for Best Cadet & 2,000/- for Second Best Cadet",
      "Should be II/III rd year Cadet",
      "Should have attended one camp.",
      "Should not won award previously.",
      "Written Test (GK & Service Subject)",
      "Individual drill test",
      "Firing",
      "Interview"
    ],
    documents: [
      "Application Form",
      "Academic Cert – True Copy",
      "NCC Cert – True Copy",
      "NCC Exam Cert – True Copy",
      "Social Service Cert – True Copy",
      "Cert From ANO – % Attendance"
    ]
  },
  {
    srNo: 3,
    name: "Shyam Benegal Scholarship",
    date: "01 Sep",
    cadets: "-",
    eligibility: [
      "Rs. 10,000/- Per Cadet",
      "Corpus amount Rs. 2,57,000/-",
      "Must be in second year of service in SD/SW.",
      "'B' Certificate holder with 'A' grading.",
      "Must have attended 75% parades.",
      "Must have obtained minimum 50% marks in last academic final exam.",
      "Must not be in receipt of any other scholarship from NCC."
    ],
    documents: [
      "Application Form",
      "Academic Cert – True Copy",
      "NCC Cert – True Copy",
      "NCC Exam Cert – True Copy",
      "Social Service Cert – True Copy",
      "Cert From ANO – % Attendance"
    ]
  },
  {
    srNo: 4,
    name: "Chief Minister’s Scholarship",
    date: "01 Sep",
    cadets: "-",
    eligibility: [
      "Corpus amount Rs. 31,12,000/-",
      "Rs. 2,000/- Per Cadet",
      "Must be in second year of service in SD/SW.",
      "Minimum 'B' Certificate holder",
      "Must have attended 75% parades.",
      "Must have obtained minimum 50% marks in last academic final exam.",
      "Must not be in receipt of any other scholarship from NCC.",
      "Should be recommended by OC/CO and Group Cdr.",
      "Income of parents should not exceed Rs. 2,00,000/- per annum."
    ],
    documents: [
      "Application Form",
      "Academic Cert – True Copy",
      "NCC Cert – True Copy",
      "NCC Exam Cert – True Copy",
      "Social Service Cert – True Copy",
      "Cert From ANO – % Attendance",
      "Income Cert duly attested"
    ]
  }
];const scholarships = [
  {
    id: 5,
    name: "State Government Scholarship",
    date: "01 November",
    eligibility: [
      "Only once in NCC Service tenure either in JD/JW or SD/SW.",
      "Cadets not attended camps not eligible.",
      "Names to be fwd to Dte on Bd Proceedings duly recommended by Gp Cdr.",
      "Cdts participating in RDC are given Rs.1000/- by the State Govt hence not eligible."
    ],
    documents: [
      "Application Form",
      "Academic Cert – True Copy",
      "NCC Cert – True Copy",
      "NCC Exam Cert – True Copy",
      "Social Service Cert – True Copy",
      "Cert from ANO - % Attendance",
      "Cert from Principal – character",
      "(Formats of certs in policy file)"
    ]
  },
  {
    id: 6,
    name: "Late Ashok Mhatre Scholarship",
    date: "05 November",
    eligibility: [],
    documents: [
      "Application Form",
      "Academic Cert – True Copy",
      "NCC Cert – True Copy",
      "NCC Exam Cert – True Copy",
      "Social Service Cert – True Copy",
      "Cert From ANO - % Attendance"
    ]
  },
  {
    id: 7,
    name: "Command Scholarship",
    date: "15 July",
    group: "06 SD / 06 SW",
    eligibility: [
      "Poor Financial Background",
      "Under privileged/orphans/children of single parents.",
      "Cdts pursuing NCC activities on their own & undertaking self employment/part time jobs to make ends meet.",
      "Merits consideration as per Gp Cdr."
    ],
    documents: []
  }
];

export default function NCCGirls() {
  return (
    <div className="committee-container">
      <h2 className="committee-title">NCC Girls</h2>

      {/* Officer Details */}
      <div className="card-section">
        <div className="card-body">
          <div style={{ display: "flex", gap: "2rem" }}>
            <img
              src="/path-to-image" // Replace with actual image path
              alt="Dr. Shobha T. Rahane"
              style={{ width: "120px", height: "auto", borderRadius: "6px" }}
            />
            <div>
              <p><strong>Dr. Shobha T. Rahane</strong><br />
                Associate NCC Officer</p>
              <p>
                <strong>Directorate:</strong> NCC Dte Maharashtra (India)<br />
                <strong>Group:</strong> Aurangabad Group<br />
                <strong>Unit:</strong> 7 Mah Girls Bn NCC, Aurangabad<br />
                <strong>Year of Establishment:</strong> 1993<br />
                <strong>Total Strength:</strong> 53<br />
                <strong>Associate NCC Officer:</strong> Dr. Shobha T. Rahane
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Achievements */}
      <div className="card-section">
        <h3 className="card-heading">Achievement of NCC Officers are:</h3>
        <div className="card-body">
          <p>Attend Various Camps Every Year (2021-2022 to 2023-2024)</p>
        </div>
      </div>

      {/* About NCC */}
      <div className="card-section">
        <h3 className="card-heading">About NCC</h3>
        <div className="card-body" id="card-body">
          <p><strong>Mission:</strong><br />"UNITY AND DISCIPLINE"</p>
        </div>
      </div>

      {/* Discipline */}
      <div className="card-section">
        <h3 className="card-heading">CARDINALS OF DISCIPLINE</h3>
        <div className="card-body">
          <ul className="hygiene-list">
            <li>Obey With Smile.</li>
            <li>Be Punctual.</li>
            <li>Work Hard Without Fuss.</li>
            <li>Make No Excuses And Tell No Lies.</li>
          </ul>
        </div>
      </div>

      {/* Pledge */}
      <div className="card-section">
        <h3 className="card-heading">PLEDGE</h3>
        <div className="card-body">
          <p>
            I ………………………………… promise that I will honestly and faithfully serve my country and abide by rules and regulations
            of the National Cadet Corps and that I will do the best of my ability, attend all the parades and camps which I may
            be required to attend by my Commanding Officer.
          </p>
        </div>
      </div>

      {/* Career in NCC */}
      <div className="card-section">
        <h3 className="card-heading">CAREER IN NCC</h3>
        <div className="card-body">
          <p>
            The National Cadet Corps came into existence on 16 July 1948, under the 31st NCC Act of 1948, based on the recommendation of Pundit H. Kunzru Committee.
            NCC was started with strength of 38,500 Boys Cadets. Girls Cadets were added in the Army Wing in 1949, Air Wing in 1950 and Naval Wing in 1952...
          </p>
          <p>
            The National Cadet Corps is the only organization of its kind, which imparts Leadership, Discipline, Integration, Adventure, Military, Physical and Community Development
            training to over 13 lakhs youth of the country. The Youth of the country are the future of India. NCC is the organization to instill the values of "Unity and Discipline".
          </p>
        </div>
      </div>

      {/* Military Service Benefits */}
      <div className="card-section">
        <h3 className="card-heading">Military Nursing Service</h3>
        <div className="card-body">
          <p><strong>Many incentives provided by the NCC cadets by Para Military Forces are as follows:</strong></p>
          <ul className="hygiene-list">
            <li>BSF (Border Security Force)</li>
            <li>NCC ‘A’ Certificate: 4 marks</li>
            <li>NCC ‘B’ Certificate: 6 marks</li>
            <li>NCC ‘C’ Certificate: 10 marks</li>
            <li>CRPF (CISF): Preferential marks to NCC cadets for recruitment</li> <li>NCC ‘B’ Certificate: 1 mark</li>
            <li>NCC ‘C’ Certificate: 3 marks</li>
            <li>Coast Guard: Weightage of 15 marks for recruitment</li>
            <li>ITBP: Preference based on qualification</li>
            <li><strong>Army:</strong> Special entry via UPSC, OTA, IMA for ‘C’ Certificate holders (age 19–25)</li>
          </ul>
        </div>
      </div>

      {/* Extra Benefits */}

      {/* Certificate Examinations */}
      <div className="card-section">
        <h3 className="card-heading">CERTIFICATE EXAMINATIONS</h3>
        <div className="card-body">
          <p><strong>'B' Certificate:</strong> 2 years NCC + 75% attendance + 1 camp</p>
          <p><strong>'C' Certificate:</strong> 3 years NCC + 75% attendance + 2 camps (1 ATC required)</p>
        </div>
      </div>

      {/* Camps and Activities */}
      <div className="card-section">
        <h3 className="card-heading">Camps</h3>
        <div className="card-body">
          <p><strong>Eligibility Conditions</strong></p>
          <ul className="hygiene-list">
            <li>a) Annual Training Camps (ATC’s)</li>
            <li>b) Social Service Camps</li>
            <li>c) Centrally Organized Camps:
              <ul>
                <li>1. Basic Leadership Camps</li>
                <li>2. Advance Leadership Camps</li>
                <li>3. Thal Sainik Camps</li>
                <li>4. Republic Day Camp</li>
              </ul>
            </li>
            <li><strong>Adventure Activities</strong>:
              <ul>
                <li>Cycle / Motor Cycle Expeditions</li>
                <li>Trekking</li>
                <li>Mountaineering</li>
              </ul>
            </li>
            <li><strong>Army Training</strong>:
              <ul>
                <li>Drill</li>
                <li>Firing</li>
                <li>Bayonet Fighting</li>
                <li>Field Craft & Map Reading</li>
              </ul>
            </li>
            <li><strong>Community Development</strong>:
              <ul>
                <li>Blood Donation</li>
                <li>Campaigns like AIDS/Cancer/Adult Literacy</li>
                <li>Tree Plantation</li>
              </ul>
            </li>
            <li><strong>Participation in:</strong></li>
            <ul>
              <li>National Level Shooting Competitions</li>
              <li>National Level Sports Meets</li>
              <li>Youth Exchange Programme (Foreign countries)</li>
            </ul>
          </ul>
        </div>
      </div>{/* Cadets Enrolled Table */}
<div className="card-section">
  <h3 className="card-heading">Cadets Enrolled</h3>
  <div className="table-container">
    <table className="committee-table">
      <thead>
        <tr>
          <th>YEAR</th>
          <th>First Year</th>
          <th>Second Year</th>
          <th>Third Year</th>
          <th>Total</th>
        </tr>
      </thead>
      <tbody>
        <tr><td>2019-2020</td><td>26</td><td>21</td><td>6</td><td>53</td></tr>
        <tr><td>2020-2021</td><td>15</td><td>17</td><td>21</td><td>53</td></tr>
        <tr><td>2021-2022</td><td>13</td><td>15</td><td>5</td><td>53</td></tr>
        <tr><td>2022-2023</td><td>27</td><td>21</td><td>5</td><td>53</td></tr>
        <tr><td>2023-2024</td><td>24</td><td>19</td><td>10</td><td>53</td></tr>
      </tbody>
    </table>
  </div>
</div>

{/* Achievements */}
<div className="card-section">
  <h3 className="card-heading">Achievement</h3>
  <div className="card-body">
    <p><strong>2019-20</strong></p>
    <ol>
      <li>Ek Bharat Shresth Bharat-Parwel - Cdt Nikita Zhanan & Cdt Nagare Survana got Second Prize Cultural Programme.</li>
      <li>Ek Bharat Shresth Bharat-Nagpur - Sr/Uo. Shinde Rutuj & Jr/Uo Pawse Monika attended. Sr/Uo. Shinde Rutuj got Bronze Medal in Solo Song.</li>
      <li>Thalsainik Camp Loni Pravara - Sgt. Argade Sakshi got Bn Level CO Award for best performance and present track-suit.</li>
    </ol>
    <p><strong>2022-2023</strong></p>
    <ol>
      <li>TSC Camp Aurangabad - Cdt. Priya Kokane selected in Two TSC Camps</li>
    </ol>
    <p><strong>2023-2024</strong></p>
    <ol>
      <li>CATC Camp Pravaranagar, Loni - JUO Dighe Tekashree Randhir selected for Rock Climbing TRG Camp at Gwalior, MP</li>
      <li>CATC Camp Pravaranagar, Loni - JUO Dighe Tekashree Randhir got Best Camp Senior Gold Medal Award in Camp</li>
      <li>CATC Camp Pravaranagar, Loni - Cdt. Rale Vishakha got Second Prize Award in Solo Dance</li>
      <li>CATC Camp Pravaranagar, Loni - Cdt. Rale Vishakha and group got Third Prize in Group Dance</li>
    </ol>
  </div>
</div>

{/* "B" Certificate Exam Results */}
<div className="card-section">
  <h3 className="card-heading">“ B ” Certificate Examination Result</h3>
  <div className="table-container">
    <table className="committee-table">
      <thead>
        <tr>
          <th>YEAR</th>
          <th>EXAM APPEAR</th>
          <th>PASS</th>
          <th>RESULT</th>
        </tr>
      </thead>
      <tbody>
        <tr><td>2019-20</td><td>21</td><td>21</td><td>100%</td></tr>
        <tr><td>2020-21</td><td>10</td><td>10</td><td>100%</td></tr>
        <tr><td>2021-22</td><td>10</td><td>10</td><td>100%</td></tr>
        <tr><td>2022-23</td><td>15</td><td>12</td><td>80%</td></tr>
      </tbody>
    </table>
  </div>
</div>

{/* "C" Certificate Exam Results */}
<div className="card-section">
  <h3 className="card-heading">“ C ” Certificate Examination Result</h3>
  <div className="table-container">
    <table className="committee-table">
      <thead>
        <tr>
          <th>YEAR</th>
          <th>EXAM APPEAR</th>
          <th>PASS</th>
          <th>RESULT</th>
        </tr>
      </thead>
      <tbody>
        <tr><td>2019-20</td><td>6</td><td>5</td><td>92%</td></tr>
        <tr><td>2020-21</td><td>5</td><td>5</td><td>100%</td></tr>
        <tr><td>2021-22</td><td>5</td><td>5</td><td>100%</td></tr>
        <tr><td>2022-23</td><td>7</td><td>7</td><td>100%</td></tr>
      </tbody>
    </table>
  </div>
</div>
{/* Outreach Programmes */}
<div className="card-section">
  <h3 className="card-heading">Outreach Programmes</h3>
  <div className="card-body">
    <ul className="hygiene-list">
      <li>Conducted “International Yoga Day” on every 21st June.</li>
      <li>Rally organized for awareness of AIDS on 1st Dec every year.</li>
      <li>Tree plantation.</li>
      <li>Blood Donation Camp</li>
      <li>Cycle Expedition in Every year</li>
      <li>Tracking</li>
      <li>Swachhata Abhiyan</li>
    </ul>
  </div>
</div>

{/* Activities Year 2021-2022 */}
<div className="card-section">
  <h3 className="card-heading">Activities: Year 2021–2022</h3>
  <div className="table-container ">
    <table className="committee-table">
      <thead>
        <tr>
          <th>Sr. No</th>
          <th>Year</th>
          <th>Name of Activity</th>
          <th>Date</th>
          <th>Place of activity</th>
          <th>No. of participants Student</th>
          <th>No. of participants Teacher</th>
          <th>Outcome</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>1</td><td>2021-2022</td><td>Blood Donation Camp</td><td>17 July 2021</td><td>SMBST College, Sangamner</td>
          <td>45</td><td>11</td><td>21 Volunteer cadets donated their blood</td>
        </tr>
        <tr>
          <td>2</td><td>2021-2022</td><td>Mahatma Gandhi Jayanti Programme</td><td>02 Oct 2021</td><td>Sangamner College</td>
          <td>65</td><td>07</td><td>National unity was created by creating patriotism among the Cadets</td>
        </tr>
        <tr>
          <td>3</td><td>2021-2022</td><td>Cleanliness Program / Cleanliness Rally</td><td>02 Oct 2021</td><td>Sangamner College</td>
          <td>65</td><td>07</td><td>Convinced the importance of cleanliness to the students and created awareness about cleanliness</td>
        </tr>
        <tr>
          <td>4</td><td>2021-2022</td><td>RT-PCR Sample Test Programme</td><td>21 Oct 2021</td><td>SMBST College, Sangamner</td>
          <td>45</td><td>07</td><td>30 Cadets tested by RT-PCR Sample Test</td>
        </tr>
        <tr>
          <td>5</td><td>2021-2022</td><td>Meghna Vaccination Camp</td><td>27 Oct 2021</td><td>SMBST College, Sangamner</td>
          <td>41</td><td>09</td><td>Many Cadets, Civilians, Teachers took the vaccine</td>
        </tr>
        <tr>
          <td>6</td><td>2021-2022</td><td>Kamdi Jayanti / Savitribai Phule Jayanti Programme</td><td>03 Jan 2022</td><td>SMBST College, Sangamner</td>
          <td>40</td><td>07</td><td>Students were introduced to the idealistic personality of the country and his great work instilled in the students</td>
        </tr>
        <tr>
          <td>7</td><td>2021-2022</td><td>Karate Prashikshan Workshop</td><td>23 Feb 2022</td><td>SMBST College, Sangamner</td>
          <td>30</td><td>11</td><td>To instill self-confidence in the students by instilling self-confidence and empowering them to protect themselves</td>
        </tr>
        <tr>
          <td>8</td><td>2021-2022</td><td>Self-Defence Workshop</td><td>24 Feb 2022</td><td>SMBST College, Sangamner</td>
          <td>30</td><td>11</td><td>30 Cadets benefited from this workshop</td>
        </tr>
        <tr>
          <td>9</td><td>2021-2022</td><td>Shahid Shravanbalaji Program (Black day)</td><td>14 Feb 2022</td><td>SMBST College, Sangamner</td>
          <td>30</td><td>07</td><td>Creating national unity and Patriotism among the Cadets</td>
        </tr>
        <tr>
          <td>10</td><td>2021-2022</td><td>AIDS Awareness Program</td><td>02 Dec 2021</td><td>SMBST College, Sangamner</td>
          <td>30</td><td>02</td><td>Cadets were informed about the terrible disease AIDS</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>
{/* Camp Participation by Year */}
<div className="card-section">
  <h3 className="card-heading">Camp Participation</h3>
  <div className="table-container ">
    <table className="committee-table">
      <thead>
        <tr>
          <th>Sr. No.</th>
          <th>Academic Year</th>
          <th>Name of Camp</th>
          <th>Place of Camp</th>
          <th>Date</th>
          <th>Distance from College</th>
          <th>Duration</th>
          <th>No. of Volunteers</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>1</td><td>2020-2021</td><td>CATC Camp B and C Cert exam Camp</td><td>SMBST College (Combined)</td><td>18 Jan to 22 Jan 2021</td><td>Self</td><td>05 Days</td><td>80</td>
        </tr>
        <tr>
          <td>2</td><td>2021-2022</td><td>CATC Camp</td><td>Sangamner College (Combined)</td><td>28 Sep to 04 Oct 2021</td><td>1 KM</td><td>07 Days</td><td>80</td>
        </tr>
        <tr>
          <td>3</td><td>2022-2023</td><td>State Level CATC Camp</td><td>PVP College, Loni, Rahata</td><td>09 June to 18 June 2022</td><td>45 KM</td><td>10 Days</td><td>430</td>
        </tr>
        <tr>
          <td>4</td><td>2022-2023</td><td>State Level CATC Camp</td><td>BHR Defense Area, Ahmednagar</td><td>13 Aug to 20 Aug 2022</td><td>70 KM</td><td>08 Days</td><td>390</td>
        </tr>
        <tr>
          <td>5</td><td>2022-2023</td><td>National Level TSC Camp 210</td><td>Aurangabad</td><td>06 July to 15 July 2022</td><td>180 KM</td><td>10 Days</td><td>100</td>
        </tr>
        <tr>
          <td>6</td><td>2022-2023</td><td>National Level TSC Camp 211</td><td>Aurangabad</td><td>16 July to 25 July 2022</td><td>180 KM</td><td>10 Days</td><td>100</td>
        </tr>
        <tr>
          <td>7</td><td>2023-2024</td><td>State Level CATC Camp</td><td>PVP College, Loni</td><td>20 Aug to 29 Aug 2023</td><td>70 KM</td><td>10 Days</td><td>460</td>
        </tr>
        <tr>
          <td>8</td><td>2023-2024</td><td>State Level CATC Camp</td><td>PVP College, Loni</td><td>09 Sep to 18 Sep 2023</td><td>70 KM</td><td>10 Days</td><td>253</td>
        </tr>
        <tr>
          <td>9</td><td>2023-2024</td><td>B and C Cert Exam Workshop</td><td>Sangamner College</td><td>05 Oct to 06 Oct 2023</td><td>1 KM</td><td>02 Days</td><td>105</td>
        </tr>
        <tr>
          <td>10</td><td>2023-2024</td><td>National Level RKAC Camp</td><td>Gwalior, Madhya Pradesh</td><td>09 Oct to 20 Oct 2023</td><td>926.6 KM</td><td>12 Days</td><td>250</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>
{/* Extra Activity Tables */}
<div className="card-section">
  <h3 className="card-heading">Additional Activities – Year 2021–2022</h3>
  <div className="table-container">
    <table className="committee-table">
      <thead>
        <tr>
          <th>Sr. No</th>
          <th>Name of Activity</th>
          <th>Date Of Activity</th>
        </tr>
      </thead>
      <tbody>
        <tr><td>1</td><td>Blood Donation Camp</td><td>19 July 2021</td></tr>
        <tr><td>2</td><td>Mahatma Gandhi Jayanti Program</td><td>02 Oct 2021</td></tr>
        <tr><td>3</td><td>Cleanliness Program and Cleanliness Rally</td><td>02 Oct 2021</td></tr>
        <tr><td>4</td><td>RT-PCR Sample Test Programme</td><td>21 Oct 2021</td></tr>
        <tr><td>5</td><td>Megha Vaccination Camp</td><td>27 Oct 2021</td></tr>
        <tr><td>6</td><td>AIDS Awareness Program</td><td>02 Dec 2021</td></tr>
        <tr><td>7</td><td>Kranti Jyoti Savitribai Phule Jayanti Programme</td><td>03 Jan 2022</td></tr>
        <tr><td>8</td><td>Karate Prashikshan Workshop</td><td>23 Feb 2022</td></tr>
        <tr><td>9</td><td>Self-Defense Workshop</td><td>24 Feb 2022</td></tr>
        <tr><td>10</td><td>Shahid Shradhanjali Program (Black day)</td><td>14 Feb 2022</td></tr>
      </tbody>
    </table>
  </div>
</div>

<div className="card-section">
  <h3 className="card-heading">Additional Activities – Year 2022–2023</h3>
  <div className="table-container">
    <table className="committee-table">
      <thead>
        <tr>
          <th>Sr. No</th>
          <th>Name of Activity</th>
          <th>Date Of Activity</th>
        </tr>
      </thead>
      <tbody>
        <tr><td>1</td><td>NCC CATC Combine Camp</td><td>09 June to 18 June 2022</td></tr>
        <tr><td>2</td><td>YOGA DAY ACTIVITY Program</td><td>21 June 2022</td></tr>
        <tr><td>3</td><td>Har Ghar Tiranga Rally Program</td><td>09 August 2022</td></tr>
        <tr><td>4</td><td>Har Ghar Tiranga Week Program</td><td>09 August to 15 August 2022</td></tr>
        <tr><td>5</td><td>NCC CATC Combine Camp (214)</td><td>13 August to 20 August 2022</td></tr>
        <tr><td>6</td><td>Personality Development Program</td><td>01 September 2022</td></tr>
        <tr><td>7</td><td>Healthy Lifestyle and Aerobics Program</td><td>21 September 2022</td></tr>
        <tr><td>8</td><td>Mahatma Gandhi Jayanti & B & C Cert. Certificate Distribution</td><td>03 October 2022</td></tr>
        <tr><td>9</td><td>Disaster Management Program</td><td>09 November 2022</td></tr>
        <tr><td>10</td><td>Blood Donation Camp Program</td><td>26 November 2022</td></tr>
        <tr><td>11</td><td>Cleanliness Program and Rally in Sangamner City</td><td>03 December 2022</td></tr>
        <tr><td>12</td><td>B & C Cert. Exam Preparation & Practical Guidance Camp</td><td>04 Jan to 06 Jan 2023</td></tr>
        <tr><td>13</td><td>Collective Labour Donation and Cleanliness Program</td><td>18 Jan 2023</td></tr>
      </tbody>
    </table>
  </div>
</div>
 <div className="card-section">
      <h2 className="card-heading">Activities Conducted</h2><div className="table-container">
      <table className="committee-table" border="1">
        <thead>
          <tr>
            <th>Sr. No</th>
            <th>Year</th>
            <th>Name of Activity</th>
            <th>Date</th>
            <th>Place of Activity</th>
            <th>No. of Participated Students</th>
            <th>No. of Participated Teachers</th>
            <th>Outcome</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>1</td>
            <td>2022-23</td>
            <td>YOGA DAY ACTIVITY Program</td>
            <td>21 June 2022</td>
            <td>SMBST College, Sangamner</td>
            <td>45</td>
            <td>05</td>
            <td>Volunteer students were trained about their blood circulation.</td>
          </tr>
          <tr>
            <td>2</td>
            <td rowSpan="2">2022–23</td>
            <td>Har Ghar Tiranga Rally Program</td>
            <td>08 August 2022</td>
            <td>Sangamner City</td>
            <td>65</td>
            <td>07</td>
            <td>National unity was created by motivating the students through this activity.</td>
          </tr>
          <tr>
            <td>3</td>
            <td>Har Ghar Tiranga Week Program</td>
            <td>09 Aug to 15 Aug 2022</td>
            <td>Sangamner College</td>
            <td>65</td>
            <td>07</td>
            <td>Convinced the citizens of the area and the students about the national mission and cleanliness.</td>
          </tr>
          <tr>
            <td>4</td>
            <td>2022–23</td>
            <td>Personality Development Program</td>
            <td>16 Sept 2022</td>
            <td>SMBST College, Sangamner</td>
            <td>45</td>
            <td>07</td>
            <td>To instill self-confidence in students by making them aware of soft skills and encouraging them to present themselves.</td>
          </tr>
          <tr>
            <td>5</td>
            <td>2022–23</td>
            <td>Healthy Lifestyle and Aesthetics Program</td>
            <td>21 Sept 2022</td>
            <td>SMBST College, Sangamner</td>
            <td>41</td>
            <td>09</td>
            <td>To instill awareness in students about healthy lifestyle and aesthetics.</td>
          </tr>
          <tr>
            <td>6</td>
            <td>2022–23</td>
            <td>Mahatma Gandhi Jayanti, Workers, Police, Social Festivals, Road Awareness, Red Cross Form Certificate Distribution Programme</td>
            <td>02 Oct 2022</td>
            <td>SMBST College, Sangamner</td>
            <td>40</td>
            <td>07</td>
            <td>Students were motivated about the possibility of leadership in public life and social work through this program.</td>
          </tr>
          <tr>
            <td>7</td>
            <td>2022–23</td>
            <td>Disaster Management Program</td>
            <td>09 Oct 2022</td>
            <td>SMBST College, Sangamner</td>
            <td>30</td>
            <td>11</td>
            <td>To instill self-confidence in students by making them aware of disaster handling and encouraging them to present themselves.</td>
          </tr>
          <tr>
            <td>8</td>
            <td>2022–23</td>
            <td>Blood Donation Camp Program</td>
            <td>26 Nov 2022</td>
            <td>SMBST College, Sangamner</td>
            <td>30</td>
            <td>11</td>
            <td>45 Volunteers participated and donated their blood.</td>
          </tr>
          <tr>
            <td>9</td>
            <td>2022–23</td>
            <td>Cleanliness Program and Cleanliness Rally in Sangamner City</td>
            <td>08 Dec 2022</td>
            <td>SMBST College, Sangamner</td>
            <td>30</td>
            <td>07</td>
            <td>Created unity and awareness among students. Participated in cleanliness activity.</td>
          </tr>
          <tr>
            <td>10</td>
            <td>2022–23</td>
            <td>"B" and "C" Cert. Form Preparation & Practical Guidance Camp</td>
            <td>01 Jan 2023</td>
            <td>SMBST College, Sangamner</td>
            <td>30</td>
            <td>02</td>
            <td>Cadets were guided about the preparation of B and C certificate exams.</td>
          </tr>
          <tr>
            <td>11</td>
            <td>2022–23</td>
            <td>Cadet-Led Lecture, Donation and Cleanliness Program</td>
            <td>28 Nov 2022</td>
            <td>SMBST College, Sangamner</td>
            <td>30</td>
            <td>07</td>
            <td>To improve the awareness and discipline of the students and overall awareness about cleanliness.</td>
          </tr>
        </tbody>
      </table></div>
    </div><div className="card-section">
      <h2 className="card-heading">Camp Details of NCC</h2>

      {Object.entries(campData).map(([year, camps]) => (
        <div key={year} className="ncc-year-block">
          <h3 className="ncc-year">Year {year}</h3> <div className="table-container ">
          <table className="committee-table">
            <thead>
              <tr>
                <th>Sr. No.</th>
                <th>Name of Camp</th>
                <th>Place of Camp</th>
                <th>Date</th>
                <th>Distance from College</th>
                <th>Duration</th>
                <th>No. of Volunteers</th>
              </tr>
            </thead>
            <tbody>
              {camps.map((camp, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>{camp.nameOfCamp}</td>
                  <td>{camp.place}</td>
                  <td>{camp.date}</td>
                  <td>{camp.distance}</td>
                  <td>{camp.duration}</td>
                  <td>{camp.volunteers}</td>
                </tr>
              ))}
            </tbody>
          </table></div>
        </div>
      ))}
    </div><div className="card-section">
      <h2 className="card-heading">Scholarships</h2><div className="table-container">
      <table className="committee-table" >
        <thead>
          <tr>
            <th>Sr No</th>
            <th>Scholarship</th>
            <th>Date</th>
            <th>No of Cadets</th>
            <th>Eligibility Criteria</th>
            <th>Documents Required</th>
          </tr>
        </thead>
        <tbody>
          {scholarshipData.map((item, index) => (
            <tr key={index}>
              <td>{item.srNo}</td>
              <td>{item.name}</td>
              <td>{item.date}</td>
              <td>{item.noOfCadets}</td>
              <td>
                <ul>
                  {item.eligibility.map((line, i) => (
                    <li key={i}>{line}</li>
                  ))}
                </ul>
              </td>
              <td>
                <ul>
                  {item.documents.map((doc, i) => (
                    <li key={i}>{doc}</li>
                  ))}
                </ul>
              </td>
            </tr>
          ))} {scholarships.map((scholarship, index) => (
            <tr key={index}>
              <td>{scholarship.srNo}</td>
              <td>{scholarship.name}</td>
              <td>{scholarship.date}</td>
              <td>{scholarship.cadets}</td>
              <td>
                <ul>
                  {scholarship.eligibility.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </td>
              <td>
                <ul>
                  {scholarship.documents.map((doc, j) => (
                    <li key={j}>{doc}</li>
                  ))}
                </ul>
              </td>
            </tr>
          ))}
        </tbody>
      </table></div>
    {/* </div><div className="scholarship-table-container">
      <h2>Scholarships</h2>
      <table className="scholarship-table">
        <thead>
          <tr>
            <th>Sr No</th>
            <th>Scholarship</th>
            <th>Date</th>
            <th>No of Cadets</th>
            <th>Eligibility Criteria</th>
            <th>Documents Required</th>
          </tr>
        </thead>
        <tbody>
         
        </tbody>
      </table>
    </div>
    <div className="scholarships-container"> */}
      {/* <h2 className="scholarships-title">NCC Scholarships</h2>
      {scholarships.map((scholarship) => (
        <div key={scholarship.id} className="scholarship-card">
          <h3>{scholarship.name}</h3>
          <p><strong>Last Date:</strong> {scholarship.date} {scholarship.group ? `(${scholarship.group})` : ""}</p>
          {scholarship.eligibility.length > 0 && (
            <>
              <h4>Eligibility:</h4>
              <ul>
                {scholarship.eligibility.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </>
          )}
          {scholarship.documents.length > 0 && (
            <>
              <h4>Required Documents:</h4>
              <ul>
                {scholarship.documents.map((doc, index) => (
                  <li key={index}>{doc}</li>
                ))}
              </ul>
            </>
          )}
        </div>
      ))} */}
    </div> <div className="card-section">
      <h2 className="card-heading">8. SAHARA SCHOLARSHIP</h2>
      <ul className="committee-container">
        <li>Should have passed XII in preceding two years & marks of 12th passed to be counted for merit.</li>
        <li>Should have completed at 01 year in NCC in SW.</li>
        <li>
          65% in Science, 60% in Commerce and 55% in Arts in XII. (5% Bonus for SC/ST/OBC).
        </li>
      </ul>

      <h3 className="card-heading">Professional Course/Higher studies eligibility criteria:-</h3>
      <ul className="scholarship-list">
        <li>Should have done 02 years in NCC.</li>
        <li>Marks of XII to form merit (5% Bonus to SC/ST/OBC).</li>
        <li>Should have been admitted to any of Professional Course recognized by Govt. /UGC.</li>
      </ul>

      <h3 className="card-heading">Common Criteria:-</h3>
      <ul className="scholarship-list">
        <li>80% attendance in NCC.</li>
        <li>Preference for participation of RDC in case of tie.</li>
        <li>Should not draw Scholarship from other source.</li>
      </ul>

      <h2 className="card-heading">NCC FLAG</h2>
      {/* <img src={nccFlag} alt="NCC Flag" className="ncc-flag-image" /> */}
      <p className="ncc-flag-description">
        The NCC flag for various units of the NCC was first introduced in 1951. The flag was of same pattern, colour and size as was used by various regiments of the Army. The only difference was that it had the NCC badge and unit designation placed in the centre. Later on it was felt that the flag should be in keeping with the inter-service character of the Corps. In 1954 the existing tricolor flag was introduced. The three colors in the flag depict the three services of the Corps, red for the Army, deep blue for the Navy and light blue for the Air Force. The letters NCC and the NCC crest in gold in the middle of the flag encircled by a wreath of lotus, give the flag a colorful look and a distinct identity.
      </p>
    </div>
    </div>
  );
}
