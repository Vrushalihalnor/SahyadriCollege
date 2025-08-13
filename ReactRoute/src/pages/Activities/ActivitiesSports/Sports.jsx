import React from "react";
import "./Sports.css";

export default function Sports() {
  return (
    <div className="committee-container">
      <h2 className="committee-title">Sports</h2>
      {/* <hr className="underline" /> */}

      {/* About Sports */}
      <div className="card-section">
        <h3 className="card-heading">About Sports</h3>
        <div className="card-body">
          <p>
            Different sports require different sports skills. The students should be aware about these skills and rules,
            regulation and safety guidelines. Team sports inculcate team spirit and belongingness in students. They
            learn that participation is more important than winning or losing.
          </p>
        </div>
      </div>

      {/* Admission Process */}
      <div className="card-section">
        <h3 className="card-heading">Admission Process:</h3>
        <div className="card-body">
          <ul className="hygiene-list">
            <li>All students admitted to the college are allowed to play all types of sports as per schedule given by the Department of Physical Education & Sports.</li>
            <li>The student who developed their skills through regular sports practice and superior in playing are selected to participate in various sports competition in the college team.</li>
          </ul>
        </div>
      </div>

      {/* Infrastructure */}
      <div className="card-section">
        <h3 className="card-heading">Infrastructure:</h3>
        <div className="card-body">
          {/* Outdoor Facility */}
          <p>
            <strong>Outdoor facility for sports -</strong> There is an adjacent playground which is 50X35M for Outdoor
            games. The required facilities for Outdoor games like Volleyball, Kho-Kho, Kabaddi, Basketball.
          </p>
          <div className="table-container">
            <table className="committee-table">
              <thead>
                <tr>
                  <th>Sr. No.</th>
                  <th>Facility</th>
                  <th>Size</th>
                  <th>Surface</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>1</td><td>Volley ball</td><td>18 X 9M</td><td>Clay</td></tr>
                <tr><td>2</td><td>Basket ball</td><td>28 X 15M</td><td>Concrete</td></tr>
                <tr><td>3</td><td>Kabaddi</td><td>13M X 11M</td><td>Clay</td></tr>
                <tr><td>4</td><td>Kho-Kho</td><td>29M X 15M</td><td>Clay</td></tr>
              </tbody>
            </table>
          </div>

          {/* Indoor Facility */}
          <p>
            <strong>Indoor Facility for sports -</strong> The institution provides adequate facility for Indoor Games.
            The multipurpose hall is provided for Yoga, Table Tennis, Chess, Carom. The fully equipped Gymnasium houses
            modern equipment like treadmill, weighing machine, spinning cycle, weight plates, station exercise machine,
            gym mirrors, weight plates, chest bar, arm bar, etc. in its fitness zone. The zone is open to both students
            and staff both morning and evening.
          </p>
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
                <tr><td>1</td><td>Gymnasium Hall</td><td>11.75M X 10.15M</td></tr>
                <tr><td>2</td><td>Multipurpose hall for Yoga, Table Tennis, Chess etc.</td><td>7.77M X 6.51M</td></tr>
                <tr><td>3</td><td>Office</td><td>7.77M X 3.14M</td></tr>
                <tr><td>4</td><td>Store Room</td><td>7.4M X 3.00M</td></tr>
                <tr><td>5</td><td>Changing room</td><td>3.3M X 3.15M</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Other Facilities */}
      <div className="card-section">
        <h3 className="card-heading">Other Facilities for students:</h3>
        <div className="card-body">
          <ul className="hygiene-list">
            <li>In Intercollegiate Competition College provides T-Shirts and shorts to the players.</li>
            <li>For participation in Intercollegiate, Inter-zonal and National Competition, college provides Travelling Allowances and Daily allowances.</li>
            <li>College also provides First Aid and Medical facilities for all college students.</li>
            <li>Department also appreciate the meritorious players with awards i.e., Certificate and Trophy.</li>
            <li>College gives the first preference in admission those who have participation in state or national sports person.</li>
          </ul>
        </div>
      </div>      {/* Vision & Mission */}
      <div className="card-section">
        <h3 className="card-heading">Vision:</h3>
        <div className="card-body">
          <p>To develop sports culture and to inculcate the spirit of the sports.</p>
        </div>
      </div>

      <div className="card-section">
        <h3 className="card-heading">Mission:</h3>
        <div className="card-body">
          <p>
            To inspire the students in the art of sports by giving those proper training to play various outdoor and indoor games
            which will make them physically fit and mentally alert.
          </p>
        </div>
      </div>

      {/* Committee */}
      <div className="card-section">
        <h3 className="card-heading">Committee</h3>
        <div className="card-body">
          <p>1) President: The Principal of college</p>
          <p>2) Secretary: Director of Physical Education</p>
          <p>3) Members: One member from each faculty viz. Arts, Science & Commerce.</p>

          <div className="table-container">
            <table className="committee-table">
              <thead>
                <tr>
                  <th>Sr. No.</th>
                  <th>Committee Member</th>
                  <th>Designation</th>
                  <th>Faculty</th>
                  <th>Qualifications</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>1</td><td>Prof. Dr. B. D. Wagh</td><td>Principal</td><td>Science</td><td>M.Sc. Ph.D. (Botany)</td></tr>
                <tr><td>2</td><td>Prof. P. E. Khaire</td><td>DPE (Secretary)</td><td>Physical Education</td><td>H. Ed. (Physical Education), SET, Ph. D.</td></tr>
                <tr><td>3</td><td>Mr. Polake A. L.</td><td>Assistant Professor</td><td>Commerce</td><td>M.Sc. (Zoology), B. Ed., M.B.A (Marketing), NET</td></tr>
                <tr><td>4</td><td>Dr. Kahane S. T.</td><td>Assistant Professor</td><td>Arts</td><td>M. A. (Economics), B. Ed., MPhil, Ph. D., SET</td></tr>
                <tr><td>5</td><td>Mr. Kadlag S. P.</td><td>Assistant Professor</td><td>Computer Science</td><td>M.Sc. (Maths), PGDIM</td></tr>
                <tr><td>6</td><td>Miss J. Thombre S. P.</td><td>Assistant Professor</td><td>Arts</td><td>M.A. (History), B.Ed.</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Year-wise List of Rewarded Students */}
      <div className="card-section">
        <h3 className="card-heading">Year-wise List of Rewarded Students</h3>
        <div className="table-container">
          <table className="committee-table">
            <thead>
              <tr>
                <th>Sr. No.</th>
                <th>Name of the players</th>
                <th>Event</th>
                <th>Level</th>
                <th>Year</th>
                <th>Venue</th>
                <th>Organized by</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>1</td><td>Rahul Pawar</td><td>Athletics (800M Run)</td><td>National</td><td>2021-22</td><td>Kaski, Nepal</td><td>Sports Development, Nepal</td></tr>
              <tr><td>2</td><td>Aniket Sunil Jedhe</td><td>Badminton (Singles)</td><td>National</td><td>2021-22</td><td>Madgaon, Goa</td><td>Fit India Movement, NYKS</td></tr>
              <tr><td>3</td><td>Aniket Sunil Jedhe</td><td>Badminton (Doubles)</td><td>National (Gold)</td><td>2021-22</td><td>Madgaon, Goa</td><td>Fit India Movement, NYKS</td></tr>
              <tr><td>4</td><td>Shreenaj Kishor Dhamdhere</td><td>Badminton (Singles)</td><td>National (Gold)</td><td>2021-22</td><td>Madgaon, Goa</td><td>Fit India Movement, NYKS</td></tr>
              <tr><td>5</td><td>Shreenaj Kishor Dhamdhere</td><td>Badminton (Doubles)</td><td>National (Gold)</td><td>2021-22</td><td>Madgaon, Goa</td><td>Fit India Movement, NYKS</td></tr>
              <tr><td>6</td><td>Egurad Akash Raghunath</td><td>Power Lifting</td><td>National (Bronze)</td><td>2022-23</td><td>New Delhi</td><td>National Sports Federation, India</td></tr>
              <tr><td>7</td><td>Mr. Chavan Rushikesh</td><td>Karate</td><td>National</td><td>2022-23</td><td>Gurugram, Haryana</td><td>World Karate & Kick Boxing Union</td></tr>
              <tr><td>8</td><td>Miss Koli Ashwini</td><td>Karate</td><td>National (Silver)</td><td>2022-23</td><td>Gurugram, Haryana</td><td>World Karate & Kick Boxing Union</td></tr>
              <tr><td>9</td><td>Janeroa Harshal</td><td>Badminton (Singles)</td><td>State (Gold)</td><td>2022-23</td><td>Pune</td><td>Flame University, Pune</td></tr>
              <tr><td>10</td><td>Mr. Shreenaj Kishor Dhamdhere</td><td>Rope Skipping</td><td>National (Gold)</td><td>2022-23</td><td>Nashik</td><td>Rope Skipping Federation</td></tr>
              <tr><td>11</td><td>Mr. Chavan Rushikesh</td><td>Karate Championship</td><td>State level (Silver)</td><td>2023-24</td><td>Satara, Maharashtra</td><td>Olympic Committee</td></tr>
              <tr><td>12</td><td>Mr. Chavan Rushikesh</td><td>Karate Championship (Kata)</td><td>National (Bronze)</td><td>2023-24</td><td>Satara, Maharashtra</td><td>International Olympic Committee</td></tr>
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
