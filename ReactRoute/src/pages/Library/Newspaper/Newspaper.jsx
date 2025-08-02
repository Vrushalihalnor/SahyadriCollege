import React, { useState } from "react";
import "./Newspaper.css";

// ✅ Sidebar component with props
const Sidebar = ({ setCategory, selectedCategory }) => (
  <div className="sidebar-container">
    <ul>
      {["English", "Marathi", "Hindi"].map((lang) => (
        <li
          key={lang}
          className={selectedCategory === lang ? "active" : ""}
          onClick={() => setCategory(lang)}
        >
          {lang} Newspaper
        </li>
      ))}
    </ul>
  </div>
);

// ✅ Conditional content rendering
const NaacContent = ({ selectedCategory }) => {
  const newspapers = {
    English: [
      "The Times of India",
      "Indian Express",
      "The Hindu",
      "The Financial Express",
      "Deccan Herald",
      "The Asian Age",
      "The Hindustan Times",
      "Mid Day",
      "Mumbai Mirror",
      "DNA India",
      "Lokmat Times",
    ],
    Hindi: [
      "दैनिक भास्कर",
      "दैनिक जागरण",
      "समाचार बीबीसी हिन्दी",
      "नवभारत टाईम्स",
      "अमर उजाला",
      "लाईव्ह हिंदुस्तान",
      "लोकमत समाचार",
      "पत्रिका",
      "राष्ट्रीय सहारा",
      "ईकोनॉमिक टाईम्स",
      "दैनिक ट्रीब्यून",
    ],
    Marathi: [
      "लोकसत्त्ता",
      "लोकमत",
      "महाराष्ट्र टाईम्स",
      "सकाळ",
      "दिव्य मराठी",
      "दैनिक ऐक्य",
      "तरुण भारत",
      "पुढारी",
      "देशदूत",
      "केसरी",
      "सामना",
      "प्रहार",
      "नवप्रभा",
    ],
  };

  return (
    <div>
      <h3 className="right-title">{selectedCategory} Newspapers</h3>
      <hr />
      <div className="gray">
        <div className="break"></div>
        <ul className="newspaper-grid">
          {newspapers[selectedCategory].map((paper, index) => (
            <div className="newspaper-box" key={index}>
              {paper}
            </div>
          ))}
        </ul>
      </div>
    </div>
  );
};

// ✅ Main Component
export default function Newspaper() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("English");

  return (
    <div className="app-container">
      <div className="LibraryHead">
        <h1>Library Newspaper List</h1>
        <div className="search">
          <label>Search Newspaper: </label>
          <input
            type="text"
            placeholder="Search by Newspaper..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="search-bar"
          />
        </div>
      </div>

      <div className="below">
        <Sidebar setCategory={setCategory} selectedCategory={category} />
        <div className="right">
          <NaacContent selectedCategory={category} />
        </div>
      </div>
    </div>
  );
}
