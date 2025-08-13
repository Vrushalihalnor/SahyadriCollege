import React from "react";
import "./CompetitiveExamCenter.css";

export default function CompetitiveExamCenter() {
  return (
    <div className="cec-container">
      <h2 className="cec-title">Competitive Exam Guidance Center</h2>
      <hr className="cec-underline" />

      {/* About Section */}
      <div className="cec-card">
        <h4 className="cec-heading">About</h4>
        <p>
          Career Katta is an innovative initiative jointly undertaken by the Maharashtra Information Technology Support Centre (MITSC) 
          and Maharashtra State Higher and Technical Department. Our primary goal is to empower students with valuable skills and 
          knowledge to succeed in their careers. Its motto is to provide value-added skilled human resources. 
          Through a range of programs and resources, we aim to provide a strong foundation for their professional journeys.
        </p>
        <p>
          To make the Bureaucrats and Officers it has started 'IAS Aaplya Bhetila' and to develop entrepreneurial skills among 
          the youth it has started 'Udyojak Aaplya Bhetila'.
        </p>  
      </div>

      {/* Vision Section */}
      <div className="cec-card">
        <h4 className="cec-heading">Our Vision:</h4>
        <p>
          To provide opportunities to students to realize their full potential to become future Officers, Bureaucrats, Leaders, 
          Entrepreneurs and best of all human beings.
        </p>
      </div>

      {/* Mission Section */}
      <div className="cec-card">
        <h4 className="cec-heading">Our Mission</h4>
        <p>
          At Career Katta, we understand the significance of skilled human resources in today's competitive job market. 
          Our focus is on providing students with value-added skills that make them stand out in their chosen fields. 
          Through various skill development programs, workshops, and training sessions, we equip students with the expertise 
          and capabilities needed to excel in their careers.
        </p>
      </div>

      {/* Key Features Section */}
      <div className="cec-card">
        <h4 className="cec-heading highlight">Key Features Of Career Katta</h4>
        <ul className="cec-list">
          <li>
            <strong>IAS Aaplya Bhetila :</strong>
            <p>
              To support students interested in pursuing a career in civil services, we have introduced 'IAS Aaplya Bhetila' 
              (Meeting the IAS). This program aims to prepare students for the highly competitive civil services examination. 
              Through specialized coaching, expert guidance, and comprehensive study materials, we help students build a strong 
              foundation and enhance their chances of success in the competitive exam.
            </p>
          </li>
          <li>
            <strong>Udyojak Aaplya Bhetila :</strong>
            <p>
              We believe in nurturing entrepreneurship among the youth. As part of our commitment to promoting entrepreneurship, 
              we have launched 'Udyojak Aaplya Bhetila' (Entrepreneurship at Your Doorstep). This program offers aspiring 
              entrepreneurs guidance, mentorship, and access to resources to turn their innovative ideas into successful ventures. 
              We provide assistance at every step, from concept development to business planning and implementation.
            </p>
          </li>
          <li>
            <strong>Free Video Lectures :</strong>
            <p>
              We believe in democratizing access to quality education. That is why we provide free video lectures through our 
              YouTube channel, Uva Jagar Abhiyan. These lectures cover a wide range of topics, including Bharatiya Sanvidhanache 
              Parayan (Constitution of India), VruttapatraVedh (Newspaper Editing), and more. Students can access these resources 
              anytime, anywhere, and benefit from the knowledge shared by experienced educators.
            </p>
          </li>
          <li>
            <strong>Low Cost and Affordable :</strong>
            <p>
              At Career Katta, we strive to make our programs accessible to all students. We understand the financial constraints 
              faced by many individuals. Therefore, we offer our services at a nominal fee of only 365/- for a duration of three years. 
              This affordability ensures that students from diverse backgrounds can avail themselves of our valuable resources and opportunities.
            </p>
          </li>
        </ul>
      </div>

      {/* Committee Section */}
      <div className="cec-card">
        <h4 className="cec-heading">Career Guidance & Counseling Center Committee (Career Katta)</h4>
        <table className="cec-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Designation</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Dr. Dinanath Patil</td><td>Principal & Pune Divisional Principal Promoter</td></tr>
            <tr><td>Mr. Navnath Nagare</td><td>Co-Ordinator & Ahmednagar District Co-Ordinator</td></tr>
            <tr><td>Mr. Shrikant Dapse</td><td>Member</td></tr>
            <tr><td>Mr. Ganesh Thorat</td><td>Member</td></tr>
            <tr><td>Miss. Gita Navale</td><td>Member</td></tr>
            <tr><td>Miss. Prajakta Dhongade</td><td>Member</td></tr>
          </tbody>
        </table>
      </div>

      {/* Additional Links Section */}
      <div className="cec-card">
        <h4 className="cec-heading">Additional Links for Career Katta</h4>
        <p>Maharashtra Information Technology Support Center (MITSC)</p>
        <ul className="cec-links">
          <li>कॅरिअर कत्ताच्या केंद्राच्या टेलिग्राम सेवेसाठी लिंक - <a href="https://t.me/mitsclive" target="_blank" rel="noreferrer">https://t.me/mitsclive</a></li>
          <li>कॅरिअर कत्ता मार्गदर्शन होणाऱ्या सर्व कार्यक्रमांची यूट्यूब चैनल लिंक - <a href="https://youtube.com/c/uvajagar" target="_blank" rel="noreferrer">https://youtube.com/c/uvajagar</a></li>
          <li>कॅरिअर कत्ताच्या सर्वसामान्य विद्यार्थींसाठी खासकरून केलेल्या अ‍ॅप उद्योजक अ‍ॅपसाठी लिंक - <a href="https://play.google.com/store/apps/details?id=com.carrier.katta" target="_blank" rel="noreferrer">Google Play Link</a></li>
          <li>कॅरिअर कत्ताच्या इन्स्टाग्राम चैनल लिंक - <a href="https://www.instagram.com/invites/contact/?i=16x9vobzh4xhb&utm_content=c57x5gr" target="_blank" rel="noreferrer">Instagram Link</a></li>
        </ul>
      </div>

      {/* Important Websites Section */}
      <div className="cec-card">
        <h4 className="cec-heading">Important Website Links</h4>
        <ul className="cec-links">
          <li>Indian Government Website - <a href="https://www.india.gov.in/" target="_blank" rel="noreferrer">www.india.gov.in</a></li>
          <li>Maharashtra Government Website - <a href="https://www.maharashtra.gov.in/1125/Home" target="_blank" rel="noreferrer">www.maharashtra.gov.in</a></li>
          <li>Maharashtra Public Service Commission (M.P.S.C.) - <a href="https://mpsc.gov.in/home" target="_blank" rel="noreferrer">mpsc.gov.in</a></li>
          <li>Union Public Service Commission (U.P.S.C.) - <a href="https://upsc.gov.in/" target="_blank" rel="noreferrer">upsc.gov.in</a></li>
          <li>Staff Selection Commission (S.S.C.) - <a href="https://ssc.nic.in/" target="_blank" rel="noreferrer">ssc.nic.in</a></li>
          <li>All Government Job Information - <a href="http://www.freejobalert.com" target="_blank" rel="noreferrer">www.freejobalert.com</a></li>
          <li><a href="https://majhinaukri.in" target="_blank" rel="noreferrer">majhinaukri.in</a></li>
        </ul>
      </div> <div className="cec-container">
      <h2 className="cec-title">Competitive Exam Guidance Center</h2>
      <hr className="cec-underline" />

      {/* ...existing sections remain unchanged... */}

      {/* 🆕 Year of Implementation */}
      <div className="cec-card">
        <h4 className="cec-heading">Year of Implementation</h4>
        <ul>
          <li>Academic year - 2021-22</li>
          <li>Academic year - 2022-23</li>
          <li>Academic year - 2023-24</li>
        </ul>
      </div>

      {/* 🆕 Number of Students Enrolled */}
      <div className="cec-card">
        <h4 className="cec-heading">Number of students enrolled</h4>
        <table className="cec-table">
          <thead>
            <tr>
              <th>Sr. No.</th>
              <th>Academic year</th>
              <th>Number of students enrolled</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>1</td><td>2021-22</td><td>850</td></tr>
            <tr><td>2</td><td>2022-23</td><td>1221</td></tr>
            <tr><td>3</td><td>2023-24</td><td>2598</td></tr>
          </tbody>
        </table>
      </div>

      {/* 🆕 Add-on Course Time Table */}
      <div className="cec-card">
        <h4 className="cec-heading">Add-on Course Time Table</h4>
        <table className="cec-table">
          <thead>
            <tr>
              <th>Sr. No.</th>
              <th>Duration</th>
              <th>Name of Course</th>
              <th>Time</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>1.</td><td>16 August – 16 September</td><td>Basic Concepts of Accounting</td><td>4.00 to 5.00</td></tr>
            <tr><td>2.</td><td></td><td>Emotional Intelligence</td><td>5.00 to 6.00</td></tr>
            <tr><td>3.</td><td>17 September – 17 October</td><td>Cyber Law</td><td>4.00 to 5.00</td></tr>
            <tr><td>4.</td><td></td><td>Leadership Development</td><td>5.00 to 6.00</td></tr>
            <tr><td>5.</td><td>1 December – 30 December</td><td>Communication Skills & Personality Development</td><td>4.00 to 5.00</td></tr>
            <tr><td>6.</td><td></td><td>Time & Stress Management</td><td>5.00 to 6.00</td></tr>
            <tr><td>7.</td><td>1 January – 30 January</td><td>Financial Literacy</td><td>4.00 to 5.00</td></tr>
            <tr><td>8.</td><td></td><td>Basic Entrepreneur Skills</td><td>5.00 to 6.00</td></tr>
            <tr><td>9.</td><td>1 February – 2 March</td><td>Human Rights</td><td>4.00 to 5.00</td></tr>
            <tr><td>10.</td><td></td><td>Rights to Information Act</td><td>5.00 to 6.00</td></tr>
            <tr><td>11.</td><td>2 May – 30 May</td><td>Digital Marketing</td><td>4.00 to 5.00</td></tr>
            <tr><td>12.</td><td></td><td>Tourism Management</td><td>5.00 to 6.00</td></tr>
            <tr><td>13.</td><td>1 June – 30 June</td><td>Renewable Energy</td><td>4.00 to 5.00</td></tr>
            <tr><td>14.</td><td></td><td>Consumer Protection Act 2019</td><td>5.00 to 6.00</td></tr>
            <tr><td>15.</td><td>1 July – 30 July</td><td>Road Safety & Awareness Training</td><td>4.00 to 5.00</td></tr>
            <tr><td>16.</td><td></td><td>Personality Development for Overseas Placement</td><td>5.00 to 6.00</td></tr>
          </tbody>
        </table>
      </div>
    </div>{/* Guidance Sessions Record Section */}
<div className="cec-card">
  <h4 className="cec-heading">Guidance Sessions Record</h4>
  <div className="cec-table-container">
    <table className="cec-table">
      <thead>
        <tr>
          <th>Year</th>
          <th>Resource</th>
          <th>Subject</th>
          <th>Students Enrolled</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td rowSpan="10">2021-22</td>
          <td>Mr. Navnath Nagare, S.M.B.S.T. College, Sangamner</td>
          <td>Importance of competitive examination</td>
          <td>240</td>
        </tr>
        <tr>
          <td>Hon’ble Yashvantrao Shitole, President-MITSC, Kolhapur<br/>18/12/2021</td>
          <td>Students Communication & Guidance</td>
          <td>181</td>
        </tr>
        <tr>
          <td>Mr. Sachin Dorge, S.M.B.S.T. College, Sangamner</td>
          <td>Importance of Ancient History in Competitive Exams</td>
          <td>220</td>
        </tr>
        <tr>
          <td>Dr. Ganesh Walunj, S.M.B.S.T. College, Sangamner</td>
          <td>Importance of Economics in Competitive Exams</td>
          <td>180</td>
        </tr>
        <tr>
          <td>Mr. Sachin Dorge, S.M.B.S.T. College, Sangamner</td>
          <td>General History</td>
          <td>193</td>
        </tr>
        <tr>
          <td>Hon’ble Dr. Malojirav Bhosale<br/>Director - State Administrative Business Education Institute SIAC<br/>31/12/2021</td>
          <td>SIAC Exam Guidance & Students Communication</td>
          <td>110</td>
        </tr>
        <tr>
          <td>Dr. S. Y. Brahamne, S.M.B.S.T. College, Sangamner</td>
          <td>Communication Skills</td>
          <td>150</td>
        </tr>
        <tr>
          <td>Mr. S. P. Kadlag, S.M.B.S.T. College, Sangamner</td>
          <td>Mental Ability and Math’s</td>
          <td>145</td>
        </tr>
        <tr>
          <td>Hon’ble Yashvantrao Shitole, President-MITSC, Kolhapur<br/>09/04/2022</td>
          <td>The changing nature of career katta and benefit of NAAC assessment</td>
          <td>77 Teacher</td>
        </tr>
        <tr>
          <td>Mr. Navnath Nagare, S.M.B.S.T. College, Sangamner<br/>19/04/2022</td>
          <td>MPSC Guidance</td>
          <td>180</td>
        </tr>
        <tr>
          <td rowSpan="4">2022-23</td>
          <td>Hon’ble Sandeep Shirole (SEBI Smart Trainer)<br/>18/08/2022</td>
          <td>Financial Literacy Workshop - Sub- Introduction to Securities Market</td>
          <td>50 Teacher</td>
        </tr>
        <tr>
          <td>Hon’ble Sandeep Shirole (SEBI Smart Trainer)<br/>19/08/2022</td>
          <td>Financial Literacy Workshop</td>
          <td>50 Students</td>
        </tr>
        <tr>
          <td>Mr. Navnath Nagare, S.M.B.S.T. College, Sangamner</td>
          <td>—</td>
          <td>—</td>
        </tr>
        <tr>
          <td>Miss. Anuja Abhale, S.M.B.S.T. College, Sangamner</td>
          <td>Mental Ability and Math’s</td>
          <td>—</td>
        </tr>
      </tbody>
    </table>
  </div>
</div><div className="cec-container">
      <h2 className="cec-title">Soft Skills</h2>
      <hr className="cec-underline" />

      {/* About Section */}
      <div className="cec-card">
        <h4 className="cec-heading">About</h4>
        <p>
          In the modern workplace, students equally need soft skills with technical skills to be successful in their career. Today’s employers seek candidates who can perform their jobs well but who can also fit into the workplace culture and interact with other employees. In order to do these things successfully, students need to develop soft skills.
        </p>
        <p>
          Soft skills are attributes that enable students to engage in meaningful interactions with others. Since most jobs require teamwork, it’s important to possess soft skills to enhance your employability and achieve your dream job. They will help you increase your productivity in your career, build professional relationships and thrive at your job.
        </p>
      </div>

      {/* Mission Section */}
      <div className="cec-card">
        <h4 className="cec-heading">Our Mission</h4>
        <ul>
          <li>
            Provide an excellent teaching and soft skills training of exceptional quality through facilitators who are constantly evolving to achieve their highest potentials and are empowering others to do the same.
          </li>
          <li>
            To make students dynamic, vibrant, value-based learners comprising exceptionally skilled, motivated and committed professionals.
          </li>
        </ul>
      </div>

      {/* Vision Section */}
      <div className="cec-card">
        <h4 className="cec-heading">Our Vision</h4>
        <p>The best thing you can do for your organization is to help yourself succeed.</p>
      </div>

      {/* Offerings Section */}
      <div className="cec-card">
        <h4 className="cec-heading">We Offer Our Students:</h4>
        <ul>
          <li>Maximum group discussion</li>
          <li>Presentation skills by bringing them on the stage to express their ideas</li>
          <li>Presentation skills by making their groups and to perform their themes on the stage instantly</li>
        </ul>
      </div>

      {/* Enrollment Table */}
      <div className="cec-card">
        <h4 className="cec-heading">Year wise enrollment for soft skills course</h4>
        <div className="cec-table-container">
          <table className="cec-table">
            <thead>
              <tr>
                <th>Sr. No.</th>
                <th>Year Of Implementation</th>
                <th>Number of students enrolled</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>1</td><td>2013-14</td><td>95</td></tr>
              <tr><td>2</td><td>2014-15</td><td>94</td></tr>
              <tr><td>3</td><td>2015-16</td><td>88</td></tr>
              <tr><td>4</td><td>2016-17</td><td>94</td></tr>
              <tr><td>5</td><td>2017-18</td><td>155</td></tr>
              <tr><td>6</td><td>2018-19</td><td>107</td></tr>
              <tr><td>7</td><td>2019-20</td><td>141</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Committee Section */}
      <div className="cec-card">
        <h4 className="cec-heading">Committee</h4>
        <div className="cec-table-container">
          <table className="cec-table">
            <thead>
              <tr>
                <th>Sr. No</th>
                <th>Name of member</th>
                <th>Designation</th>
                <th>Mobile No</th>
                <th>Email</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1</td>
                <td>Dr. Milind M. Sakalkale</td>
                <td>Co-ordinator</td>
                <td>9011035894</td>
                <td>milindsakalkale65@gmail.com</td>
              </tr>
              <tr>
                <td>2</td>
                <td>Mr. Dinkar C. Pawar</td>
                <td>Member</td>
                <td>9011716969</td>
                <td>dcpawar69@gmail.com</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Agency Info */}
      <div className="cec-card">
        <h4 className="cec-heading">Name of the Agencies involved with contact details:</h4>
        <p>—</p> {/* Add agency info here if available */}
      </div>
    </div> <div className="cec-container">
      <h2 className="cec-title">Soft Skills Sessions (2018-19 & 2019-20)</h2>
      <hr className="cec-underline" />

      <div className="cec-card">
        <div className="cec-table-container">
          <table className="cec-table">
  <thead>
    <tr>
      <th>Year of Implementation</th>
      <th>Name of the Resource Person with Contact Details</th>
      <th>Name of the Subject</th>
      <th>Number of Students Enrolled</th>
    </tr>
  </thead>
  <tbody>
    {/* 2019-20 */}
    <tr>
      <td rowSpan="11">2019-20</td>
      <td>Dr. Santosh Khedlekar – 9922097890 (Industrial Manager, Shirdi)</td>
      <td>Personality Development</td>
      <td rowSpan="11">141</td>
    </tr>
    <tr><td>Dr. B.D. Wagh – 9922190906 (SMBST College, Sangamner)</td><td>Positive Attitude & Self Esteem</td></tr>
    <tr><td>Dr. S.Y. Brahmane – 9227435891 (SMBST College, Sangamner)</td><td>Communication Skills</td></tr>
    <tr><td>Prof. D.C. Pawar – 9011716969 (SMBST College, Sangamner)</td><td>Event Management</td></tr>
    <tr><td>Dr. M.M. Sakalkale – 9011035894 (SMBST College, Sangamner)</td><td>Body Language</td></tr>
    <tr><td>Dr. Parag Saraf – 9222255501 (Director, Dhruv Academy)</td><td>Interview Technique</td></tr>
    <tr><td>Prof. I.D. Ghaywat – 9228744931 (SMBST College, Sangamner)</td><td>Mental Health</td></tr>
    <tr><td>Prof. T.S. Jadhav – 9423793813 (SMBST College, Sangamner)</td><td>Scientific Attitude</td></tr>
    <tr><td>Prof. S.D. Nawale – 9224455897 (SMBST College, Sangamner)</td><td>Value Education</td></tr>
    <tr><td>Mr. Iran Chaudgule – 7588359989 (SMBST College, Sangamner)</td><td>Cyber Crime and Cyber Law</td></tr>
    <tr><td>Dr. V.D. Wakchaure – 9500583641 (Amrutvahini MBA College, Sangamner)</td><td>Interview Technique</td></tr>

    {/* 2018-19 */}
    <tr>
      <td rowSpan="10">2018-19</td>
      <td>Dr. Omkar Kortikar – 9850218004 (Ashwini Sparsha Hospital, Sangamner)</td>
      <td>Developing Self Confidence</td>
      <td rowSpan="10">107</td>
    </tr>
    <tr><td>Prof. I.D. Ghaywat – 9228744931 (SMBST College, Sangamner)</td><td>I am OK – You are OK</td></tr>
    <tr><td>Prof. V.K. Deshmukh (Sangamner College, Sangamner)</td><td>Scientific Attitude</td></tr>
    <tr><td>Dr. Anuradha Dube – 9011029949 (PVP College, Loni)</td><td>Attitude – The Winning Edge</td></tr>
    <tr><td>Dr. N.R. Telrandhe – 9011243673 (Amrutvahini MBA College, Sangamner)</td><td>Team Building</td></tr>
    <tr><td>Mr. Kadiag Tushar – 9851198211 (Benchmark Institution, Nashik)</td><td>How to make a Great PowerPoint Presentation</td></tr>
    <tr><td>Mr. Satvik V.C. – 9552034246 (Amrutvahini MBA College, Sangamner)</td><td>Career Planning</td></tr>
    <tr><td>Dr. M.M. Sakalkale – 9011035894 (SMBST College, Sangamner)</td><td>Body Language</td></tr>
    <tr><td>Prof. T.S. Jadhav – 9423793813 (SMBST College, Sangamner)</td><td>Motivation</td></tr>

    {/* 2016-17 */}
    <tr>
      <td rowSpan="5">2016-17</td>
      <td>Dr. V.D. Wakchaure – 9500583641 (Amrutvahini MBA College)</td>
      <td>Interview Technique</td>
      <td rowSpan="5">94</td>
    </tr>
    <tr><td>Dr. N.R. Telrandhe – 9011243673 (Amrutvahini MBA College)</td><td>Team Building</td></tr>
    <tr><td>Mr. Kadiag Tushar – 9851193821 (Benchmark Institution, Nashik)</td><td>How to make great PPT</td></tr>
    <tr><td>Mr. Anil Deshpande</td><td>Youth and Political Apathy</td></tr>
    <tr><td>Mr. Sandip Wakchaure – Teacher (Sangamner)</td><td>Positive Attitude</td></tr>

    {/* 2015-16 */}
    <tr>
      <td rowSpan="7">2015-16</td>
      <td>Prof. T.S. Jadhav – 9423793813 (SMBST College)</td>
      <td>Value Education</td>
      <td rowSpan="7">88</td>
    </tr>
    <tr><td>Dr. Omkar Kortikar – 9850218004 (Ashwini Sparsha Hospital, Sangamner)</td><td>Positive Attitude</td></tr>
    <tr><td>Mr. Kadiag Tushar – 9851193821 (Benchmark Institution, Nashik)</td><td>How to make great PPT</td></tr>
    <tr><td>Prof. V.K. Deshmukh (Sangamner College)</td><td>Science and Adhyatma</td></tr>
    <tr><td>Dr. M.B. Waman – 9822670939 (SMBST College)</td><td>Personality Development</td></tr>
    <tr><td>Dr. M.M. Sakalkale – 9011035894 (SMBST College)</td><td>Communication Skills</td></tr>
    <tr><td>Prof. I.D. Ghaywat – 9228744931 (SMBST College)</td><td>Leadership</td></tr> <tr>
                <td rowSpan="5">2015-16</td>
                <td>Prof. T.S. Jadhav – 9423793813, SMBST College</td>
                <td>Motivation</td>
                <td rowSpan="5">88</td>
              </tr>
              <tr><td>Prof. S.D. Navale – 9922435897, SMBST College</td><td>Value Education</td></tr>
              <tr><td>Dr. B.D. Wagh – 9922190906, SMBST College</td><td>Positive Attitude and Self Esteem</td></tr>
              <tr><td>Dr. D.C. Pawar – 9011716969</td><td>Event Management</td></tr>
              <tr><td>Prof. T.S. Jadhav – 9423793813</td><td>Attitude – The Winning Edge</td></tr> <tr>
                <td rowSpan="6">2013-14</td>
                <td>Dr. D.M. Gurjarthi – 9823061361</td>
                <td>Personality Development</td>
                <td rowSpan="6">95</td>
              </tr>
              <tr><td>Dr. S.K. Bacchhav – 9421101940</td><td>Computer Literacy</td></tr>
              <tr><td>Dr. H.A. Rathode – 9850313372</td><td>Communication Skills</td></tr>
              <tr><td>Prof. T.S. Jadhav – 9423793813</td><td>Motivation</td></tr>
              <tr><td>Prof. I.D. Ghaywat – 9228744931</td><td>Leadership</td></tr>
              <tr><td>Prof. S.D. Navale – 9922435897</td><td>Value Education</td></tr>
  </tbody>
</table>

        </div>
      </div>
    </div> <div className="cec-container">
      {/* <h2 className="cec-title">Soft Skills Sessions (2013–14 to 2015–16)</h2> */}
      <hr className="cec-underline" />
    </div>

    </div>
  );
}
