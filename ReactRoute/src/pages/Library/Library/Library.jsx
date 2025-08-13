// Library.jsx
import React, { useState } from "react";
import books from "./books.json";
import "./Library.css";

export default function Library() {
  const [query, setQuery] = useState("");

  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="app-container">
      <div className="LibraryHead">
        <div className="welcomeLibrary">
          <h1>WELCOME</h1>
          <h1>TO</h1>
          <h1>SAHYADRI LIBRARY</h1>
        </div>

        <div className="search">
          <label>Search book:</label>
          <input
            type="text"
            placeholder="Search by book title..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="search-bar"
          />
        </div>
      </div>

      <div className="book-grid">
        <div className="book-columns">
          {/* Left Column */}
          <div className="book-column">
            {filteredBooks
              .slice(0, Math.ceil(filteredBooks.length / 2))
              .map((book, index, array) => (
                <React.Fragment key={`left-${index}`}>
                  <div className="book-card">
                    <img src={book.image} alt={book.title} />
                    <div className="book-info">
                      <h3>Book Title : {book.title}</h3>
                      <p><strong>Author :</strong> {book.author}</p>
                      <p><strong>Price :</strong> {book.price}</p>
                      <p><strong>Available Copies :</strong> {book.copies}</p>
                    </div>
                  </div>
                  {index < array.length - 1 && <hr className="row-divider" />}
                </React.Fragment>
              ))}
          </div>

          {/* Vertical Divider */}
          <div className="vertical-divider" />

          {/* Right Column */}
          <div className="book-column">
            {filteredBooks
              .slice(Math.ceil(filteredBooks.length / 2))
              .map((book, index, array) => (
                <React.Fragment key={`right-${index}`}>
                  <div className="book-card">
                    <img src={book.image} alt={book.title} />
                    <div className="book-info">
                      <h3>Book Title : {book.title}</h3>
                      <p><strong>Author :</strong> {book.author}</p>
                      <p><strong>Price :</strong> {book.price}</p>
                      <p><strong>Available Copies :</strong> {book.copies}</p>
                    </div>
                  </div>
                  {index < array.length - 1 && <hr className="row-divider" />}
                </React.Fragment>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}