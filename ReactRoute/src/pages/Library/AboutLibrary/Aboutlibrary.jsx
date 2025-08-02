import React, { useState } from "react";
import "./AboutLibrary.css";

// ✅ Sidebar Component
const Sidebar = ({ setCategory, selectedCategory, categories }) => (
  <div className="sidebar-container">
    <ul>
      {categories.map((category) => (
        <li
          key={category}
          className={selectedCategory === category ? "active" : ""}
          onClick={() => setCategory(category)}
        >
          {category}
        </li>
      ))}
    </ul>
  </div>
);

// ✅ Main Content Component
const NaacContent = ({ selectedCategory }) => {
  const newspapers = {
    "About Maharaja Sayajirao Gaikwad Library": [
      "Library is central organ of an academic institution. Primary objective of academic Libraries is to support the teaching learning programmes of the colleges. Library is a centre for excellence in respect of information resources. Real education can only be achieved through the libraries the libraries are gradually being recognized for their academic services. The Maharaja- Sayajirao Gaikwad Granthalaya is established in June 1990. separate library building is available and the area is 5600 sq.ft, with reading room for 150 students. Now the library is fulfilled with 40000 books including text, reference, Dictionaries, Encyclopaedias and other books, CDS and Audio-Visual material. The library Subscribes standard"
    ],
    "Aims of the Library": [
      "To develop students positive attitude towards life through reading.",
      "To inspire the students towards better understanding and use of IT/ Computer oriented interphase.",
      "To create and develop students reading habits."
    ],
    "Library Rules and Regulations": [
      "1. Every student should bring their I card and Library Card while coming to library.",
      "2. In the library books will be issued only on library card.",
      "3. If the I card is lost then issued on payment of Rs. 100/- for duplicate and Rs. 20/- for library card.",
      "4. Under graduate students can borrow one book for 6 days.",
      "5. P.G. & Research students can borrow two books for 6 days.",
      "6. All students can borrow Journals, Periodicals, Newspapers, CD, and DVD etc.",
      "7. If the book is lost student should pay Double Price of the book or replace the same copy.",
      "8. The membership fee for stake-holders is Rs. 1000/- for deposit & Rs. 500/- for one year."
    ],
  };

  return (
    <div>
      <h3 className="right-title">{selectedCategory}</h3>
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
export default function Aboutlibrary() {
  const [query, setQuery] = useState("");
  const categories = [
    "About Maharaja Sayajirao Gaikwad Library",
    "Aims of the Library",
    "Library Rules and Regulations"
  ];
  const [category, setCategory] = useState(categories[0]);

  return (
    <div className="app-container">
      <div className="Abouthead">
        <h1>About Library</h1>
        <div className="search">
          <label>Search Content: </label>
          <input
            type="text"
            placeholder="Search..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="search-bar"
          />
        </div>
      </div>

      <div className="below">
        <Sidebar
          categories={categories}
          setCategory={setCategory}
          selectedCategory={category}
        />
        <div className="right">
          <NaacContent selectedCategory={category} />
        </div>
      </div>
    </div>
  );
}
