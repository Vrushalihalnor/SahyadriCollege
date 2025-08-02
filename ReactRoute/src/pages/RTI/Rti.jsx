import React from 'react';
import './RTI.css';
import Accordion from 'react-bootstrap/Accordion';

const RTI = () => {
  return (
    <div className="committee-container">
      <h3 className="committee-title">RTI</h3>
      <hr className="underline" />

      {/* RTI Act Info */}
      <div className="card-section">
        <div className="card-heading">Right to Information Act</div>
        <div className="card-body">
          <p>
            The Right to Information Act, 2005 (22 of 2005) has been enacted by the Parliament and has come into force from 15 June, 2005.
            This Act provides for right to information for citizens to secure access to information under the control of public authorities
            in order to promote transparency and accountability in the working of every public authority.
          </p>
          <p>
            According to UGC guidelines all Universities and Colleges established by law made by Parliament or by State Legislature or by
            notification by the appropriate Government or owned, controlled or substantially financed directly or indirectly by funds provided
            by the Government shall come within the meaning of a Public Authority under this Act.
          </p>
          <p>
            The full text of the Act and frequently asked questions for implementation of the act are available on the website:&nbsp;
            <a href="https://www.righttoinformation.gov.in" target="_blank" rel="noopener noreferrer">
              www.righttoinformation.gov.in
            </a>
          </p>
        </div>
      </div>

      {/* Committee Table */}
      <div className="card-section">
        <div className="card-heading">RTI Committee Member</div>
        <div className="table-container">
          <table className="committee-table">
            <thead>
              <tr>
                <th>Sr. No.</th>
                <th>Committee Member</th>
                <th>Name</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1</td>
                <td>Appellate Officer</td>
                <td>Dr. D. D. Patil <br /><em>(Principal)</em></td>
              </tr>
              <tr>
                <td>2</td>
                <td>Public Information Officer</td>
                <td>Dr. S.D. Avhad <br /><em>(Professor)</em></td>
              </tr>
              <tr>
                <td>3</td>
                <td>Assistant Public Information Officer</td>
                <td>Mr. G.N. Pansare <br /><em>(Office Superintendent)</em></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Procedure */}
      <div className="card-section">
        <div className="card-heading">Procedure</div>
        <ul className="card-body">
          <li>Application in writing can be submitted directly to the concerned Public Information Officer (PIO) in English or Marathi language.</li>
          <li>Pay the prescribed fee of Rs. 10/-. No fees for Below Poverty Line applicant. A receipt will be issued.</li>
          <li>Within 30 days you will get the information. If given by third party, objections may take 10 extra days.</li>
          <li>Further information will be provided free of charge if the timeline is not adhered to.</li>
        </ul>
      </div>

      {/* Documents */}
      <div className="card-section">
        <div className="card-heading">Documents to use</div>
        <ul className="card-body">
          <li>Apply in plain paper (No form or document is prescribed) in English or local language to the Public Information Officer of the College.</li>
        </ul>
      </div>

      {/* RTI Marathi Info */}
      <div className="card-section">
        <div className="card-heading">RTI Form in Marathi</div>
        <ul className="card-body">
          <li>Information requested by the citizen is to be provided within 30 days, 35 days where request is given to Asst. PIO, 40 days where third party is involved and 45 days for human rights violation information from listed security/intelligence agencies.</li>
          <li>Time taken for calculation and intimation of fees excluded from the time frame.</li>
        </ul>
      </div>

      {/* Sample Formats Accordion */}
      <div className="card-section">
        <div className="card-heading">Sample Format for RTI Application</div>
        <Accordion>
          <Accordion.Item eventKey="0">
            <Accordion.Header>Sample Marathi Format for RTI Application</Accordion.Header>
            <Accordion.Body>
              {/* Replace below with actual Marathi format */}
              <p>प्रिय महोदय, <br /> कृपया मला खालील माहिती RTI अंतर्गत प्रदान करावी...</p>
            </Accordion.Body>
          </Accordion.Item>
          <Accordion.Item eventKey="1">
            <Accordion.Header>Sample English Format for RTI Application</Accordion.Header>
            <Accordion.Body>
              {/* Replace below with actual English format */}
              <p>To,<br /> The Public Information Officer,<br /> Sub: Request for information under RTI Act, 2005<br /> Respected Sir/Madam, ...</p>
            </Accordion.Body>
          </Accordion.Item>
        </Accordion>
      </div>
    </div>
  );
};

export default RTI;
