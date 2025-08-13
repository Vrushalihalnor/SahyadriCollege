import React from "react";
import "./Sports.css"; // Reusing the same CSS

export default function NCCBoys() {
  return (
    <div className="committee-container">
      <h2 className="committee-title">NCC Boys</h2>

      {/* Officer Profile */}
      <div className="card-section">
        <div className="card-body">
          <img
            src="path-to-profile-image.jpg"
            alt="Lt. Dr. Rajendra S. Jorwar"
            style={{ width: "120px", float: "left", marginRight: "20px" }}
          />
          <p><strong>Lt. Dr. RAJENDRA S. JORWAR</strong><br />
            ASSOCIATE NCC OFFICER
          </p>

          <table className="committee-table">
            <tbody>
              <tr><td><strong>Directorate</strong></td><td>NCC Dte Maharashtra (India)</td></tr>
              <tr><td><strong>Group</strong></td><td>Aurangabad Group</td></tr>
              <tr><td><strong>Unit</strong></td><td>57 Mah Bn NCC, Ahmednagar</td></tr>
              <tr><td><strong>Year of Establishment</strong></td><td>1992</td></tr>
              <tr><td><strong>Total Strength</strong></td><td>53</td></tr>
              <tr><td><strong>Associate NCC Officer</strong></td><td>Lt. Rajendra S. Jorwar</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Achievement */}
      <div className="card-section">
        <h3 className="card-heading">Achievement of NCC Officers</h3>
        <div className="card-body">
          <p>
            Completed Pre-commission course PRCN No.SD-172: At Officers Training Academy, Nagpur Kamptee<br />
            (Mah) (12 Jun – 23 Sep 2023)
          </p>
        </div>
      </div>

      {/* About NCC */}
      <div className="card-section">
        <h3 className="card-heading">About NCC</h3>
        <div className="card-body">
          <p><strong>Mission</strong></p>
          <p><strong>"UNITY AND DISCIPLINE"</strong></p>
        </div>
      </div>

      {/* Cardinals of Discipline */}
      <div className="card-section">
        <h3 className="card-heading">Cardinals of Discipline</h3>
        <div className="card-body">
          <ul className="hygiene-list">
            <li>Obey With Smile.</li>
            <li>Be Punctual.</li>
            <li>Work Hard Without Fuss.</li>
            <li>Make No Excuses and Tell No Lies.</li>
          </ul>
        </div>
      </div>

      {/* Pledge */}
      <div className="card-section">
        <h3 className="card-heading">Pledge</h3>
        <div className="card-body">
          <p>
            I ………………………………… promise that I will honestly and faithfully serve my country and abide by rules and regulations of the
            National Cadet Corps and that I will do the best of my ability, attend all the parades and camps which I may be required
            to attend by my Commanding Officer.
          </p>
        </div>
      </div>

      {/* Career in NCC */}
      <div className="card-section">
        <h3 className="card-heading">Career in NCC</h3>
        <div className="card-body">
          <p>
            The National Cadet Corps came into existence on 16 July 1948, under the 31st NCC Act of 1948, based on the recommendation
            of Pundit H. Kunzru Committee. NCC was started with strength of 38,500 Boys Cadets. Girls Cadets were added in the Army Wing
            in 1949, Air Wing in 1950 and Naval Wing in 1952. In the initial stages, NCC was confined mainly to the urban areas. Today NCC
            has spread to every corner of the country, having more than 13 lakhs Cadets. The National Cadet Corps, which has both Boys and
            Girls as cadets, has the basic aim of developing the character qualities in the youth to make them good citizens of the society
            and worthy leaders of the future in every walk of life.
          </p>
          <p>
            The National Cadet Corps is the only organization of its kind, which imparts Leadership, Discipline, Integration, Adventure,
            Military, Physical and Community Development training to over 13 lakhs youth of the country. The Youth of the country are the
            future of India. NCC is the organization to instill the values of “Unity and Discipline”- the Motto of the National Cadet Corps.
          </p>
          <p>
            The NCC has a total of 765 units in India which encompasses 586 districts in the country, covering 6985 schools and 5150 colleges.
          </p>
          <p>
            The NCC is staffed by 1697 Armed Forces Officers, 11093 junior and non-commissioned Officers of the Defense Forces, 24 Whole Time
            Lady Officers and 10351 Associate NCC Officers in college professors and school teachers. In all, NCC has 17 Group Headquarters,
            647 Army Wing Units, 58 Naval Wing Units and 58 Air Wing Units. For training of the staff, it has an Officers Training Academy at
            Kamptee and Women Officers Training Academy at Gwalior. NCC is funded by the Central Govt and the respective State Govt. The
            Central Advisory Committee is headed by Defense Minister and the State Advisory Committee give inputs to the activities in NCC.
          </p>
        </div>
      </div><div className="committee-container">
      <h2 className="committee-title">Certificate Examinations & Activities</h2>

      {/* B Certificate */}
      <div className="card-section">
        <h3 className="card-heading">CERTIFICATE EXAMINATIONS</h3>
        <div className="card-body">
          <p>
            <strong>'B' Certificate Examination</strong><br />
            Conducted by Aurangabad Group.<br />
            2 years of NCC training with 75% attendance, should attend one camp.
          </p>
        </div>
      </div>

      {/* C Certificate */}
      <div className="card-section">
        <h3 className="card-heading">CERTIFICATE EXAMINATIONS</h3>
        <div className="card-body">
          <p>
            <strong>'C' Certificate Examination:</strong><br />
            Conducted by Aurangabad Group.<br />
            3 years of NCC training with 75% attendance, should attend two camps in which one must be ATC.
          </p>
        </div>
      </div>

      {/* Cadets Enrolled Table */}
      <div className="card-section">
        <h3 className="card-heading">Cadets Enrolled</h3>
        <div className="card-body">
          <div className="table-container">
            <table className="committee-table">
              <thead>
                <tr>
                  <th>YEAR</th>
                  <th>1<sup>st</sup> Year</th>
                  <th>2<sup>nd</sup> Year</th>
                  <th>3<sup>rd</sup> Year</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>2022-23</td><td>21</td><td>15</td><td>17</td><td>53</td></tr>
                <tr><td>2021-22</td><td>23</td><td>17</td><td>13</td><td>53</td></tr>
                <tr><td>2020-21</td><td>20</td><td>15</td><td>18</td><td>53</td></tr>
                <tr><td>2019-20</td><td>22</td><td>15</td><td>16</td><td>53</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Participation in Camps */}
      <div className="card-section">
        <h3 className="card-heading">Year wise Participation in Different Camps</h3>
        <div className="card-body">
          <div className="table-container">
            <table className="committee-table">
              <thead>
                <tr>
                  <th>YEAR</th>
                  <th>National Integration Camp</th>
                  <th>Trekking Camp</th>
                  <th>Thal Sainik Camp</th>
                  <th>CATC Camp</th>
                  <th>Basic Leadership Camp</th>
                  <th>ATC Camp</th>
                  <th>Sport Camp</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>2022-23</td><td>--</td><td>--</td><td>--</td><td>20</td><td>--</td><td>07</td><td>--</td></tr>
                <tr><td>2021-22</td><td>--</td><td>--</td><td>--</td><td>25</td><td>--</td><td>05</td><td>--</td></tr>
                <tr><td>2020-21</td><td>--</td><td>--</td><td>--</td><td>20</td><td>--</td><td>13</td><td>--</td></tr>
                <tr><td>2019-20</td><td>--</td><td>--</td><td>--</td><td>18</td><td>-</td><td>13</td><td>--</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* B Certificate Exam Result */}
      <div className="card-section">
        <h3 className="card-heading">“B” Certificate Examination Result</h3>
        <div className="card-body">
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
                <tr><td>2022-23</td><td>14</td><td>14</td><td>100%</td></tr>
                <tr><td>2021-22</td><td>17</td><td>17</td><td>100%</td></tr>
                <tr><td>2020-21</td><td>15</td><td>15</td><td>100%</td></tr>
                <tr><td>2019-20</td><td>15</td><td>15</td><td>100%</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* C Certificate Exam Result */}
      <div className="card-section">
        <h3 className="card-heading">“C” Certificate Examination Result</h3>
        <div className="card-body">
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
                <tr><td>2022-23</td><td>11</td><td>10</td><td>99%</td></tr>
                <tr><td>2021-22</td><td>13</td><td>01</td><td>99%</td></tr>
                <tr><td>2020-21</td><td>18</td><td>18</td><td>100%</td></tr>
                <tr><td>2019-20</td><td>16</td><td>16</td><td>100%</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* NCC Flag Info */}
      <div className="card-section">
        <h3 className="card-heading">NCC FLAG</h3>
        <div className="card-body">
          <p>
            The NCC flag for various units of the NCC was first introduced in 1951. The flag was of same pattern, colour and size as was used
            by various regiments of the Army. The only difference was that it had the NCC badge and unit designation placed in the centre. Later
            on it was felt that the flag should be in keeping with the inter-service character of the Corps. In 1954 the existing tricolor flag
            was introduced. The three colors in the flag depict the three services of the Corps, red for the Army, deep blue for the Navy and
            light blue for the Air Force. The letters NCC and the NCC crest in gold in the middle of the flag encircled by a wreath of lotus,
            give the flag a colorful look and a distinct identity.
          </p>
        </div>
      </div>
    </div>
    </div>
  );
}
