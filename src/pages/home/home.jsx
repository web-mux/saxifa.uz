import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Home.css";

export default function Home() {
  const [activeIndex, setActiveIndex] = useState(2);

  const trendingBooks = [
    { title: "Alkimyogar", author: "Paulo Koelho", rating: "4.9" },
    { title: "Shaytanat", author: "Tohir Malik", rating: "4.8" },
    { title: "O‘tkan kunlar", author: "Abdulla Qodiriy", rating: "5.0" },
    { title: "1984", author: "Jorj Oruell", rating: "4.7" },
    { title: "Kichik shahzoda", author: "Antuan de Sent-Ekzyuperi", rating: "4.9" },
  ];

  return (
    <div className="home-trend">
      {/* HERO – o‘zgarmaydi */}
      <section className="hero-trend">
        <div className="hero-content-trend">
          <h1 className="hero-title-trend">
            O‘zbekistonning<br />
            <span className="highlight">raqamli kutubxonasi</span>
          </h1>
          <p className="hero-subtitle-trend">
            Millionlab kitoblar – bir marta bosish bilan
          </p>
          <div className="hero-actions-trend">
            <Link to="/books" className="btn-trend">Barcha kitoblar</Link>
          </div>
        </div>
      </section>

      {/* 5 TA KITOB – TO‘LIQ TO‘G‘RILANGAN CAROUSEL */}
      <section className="trending-carousel">
        <div className="carousel-wrapper">
          {trendingBooks.map((book, i) => (
            <div
              key={i}
              className={`carousel-item ${activeIndex === i ? "active" : ""}`}
              // BUTUN KARTA bosilganda faqat index o‘zgaradi
              onClick={(e) => {
                e.stopPropagation();   // boshqa joylarga tarqalib ketmasin
                setActiveIndex(i);
              }}
            >
              <div className="book-cover-trend">
                <img
                  src={`https://picsum.photos/500/750?random=${i + 500}`}
                  alt={book.title}
                  className="book-img"
                />
                <div className="book-glow"></div>
              </div>

              {/* MATN QISMI – bu yerga bosilganda ham faqat index o‘zgaradi */}
              <div 
                className="book-info-trend"
                onClick={(e) => e.stopPropagation()} // matn ichidagi linklar ishlamasin
              >
                <h3 className="book-title-trend">{book.title}</h3>
                <p className="book-author-trend">{book.author}</p>
                <div className="rating-trend">
                  <span className="star">★</span> {book.rating}
                </div>
              </div>

              {/* Tugma faqat faol bo‘lganda ko‘rinadi */}
              {activeIndex === i && (
                <button 
                  className="read-now-trend"
                  onClick={(e) => {
                    e.stopPropagation();   // tugma bosilganda faqat o‘qishga o‘tadi
                    // bu yerga keyin kitob sahifasiga o‘tish qo‘shiladi
                    console.log("O‘qish:", book.title);
                  }}
                >
                  O‘qish
                </button>
              )}
            </div>
          ))}
        </div>

        <Link to="/books" className="view-all-trend">
          Barcha kitoblarni ko‘rish →
        </Link>
      </section>
    </div>
  );
}