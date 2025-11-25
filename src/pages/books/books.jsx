// src/pages/books/Books.jsx

import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import "./Books.css"; // keyinroq CSS qo‘shaman

export default function Books() {
  const { t } = useTranslation();
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  // Kitoblarni yuklash (Telegram bot orqali qo‘shilganlar)
  const loadBooks = async () => {
    try {
      const res = await fetch("/data/books.json?t=" + Date.now()); // cache oldini olish
      const data = await res.json();
      setBooks(data);
    } catch (err) {
      console.error("Kitoblar yuklanmadi:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBooks();
    // Har 10 sekundda yangilanish (yangi kitob botdan kelsa darrov chiqadi!)
    const interval = setInterval(loadBooks, 10000);
    return () => clearInterval(interval);
  }, []);

  // Qidiruv filtri
  const filteredBooks = books.filter(book =>
    book.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    book.author?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Yuklab olish sonini oshirish (real loyihada backendda saqlanadi)
  const handleDownload = (id) => {
    setBooks(prev => prev.map(book =>
      book.id === id ? { ...book, downloads: (book.downloads || 0) + 1 } : book
    ));
  };

  if (loading) {
    return (
      <div className="books-page">
        <div className="container">
          <h1>{t('books') || 'Kitoblar'}</h1>
          <div className="loading">
            <div className="spinner"></div>
            <p>{t('loading') || 'Yuklanmoqda...'}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="books-page">
      <div className="container">

        {/* Sarlavha */}
        <div className="books-header">
          <h1>{t('books') || 'Kitoblar katalogi'}</h1>
          <p>{filteredBooks.length} ta kitob topildi</p>
        </div>

        {/* Qidiruv */}
        <div className="search-bar">
          <input
            type="text"
            placeholder={t('search_placeholder') || 'Kitob nomi yoki muallif...'}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <svg viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
        </div>

        {/* Kitoblar grid */}
        <div className="books-grid">
          {filteredBooks.length === 0 ? (
            <div className="no-books">
              <p>Kitob topilmadi</p>
              <Link to="/" className="btn-primary">Bosh sahifaga qaytish</Link>
            </div>
          ) : (
            filteredBooks.map(book => (
              <div key={book.id} className="book-card">
                <div className="book-cover">
                  <img
                    src={book.cover || "https://via.placeholder.com/200x300?text=No+Cover"}
                    alt={book.title}
                  />
                  <div className="rating">
                    {book.rating}/10
                  </div>
                </div>

                <div className="book-info">
                  <h3>{book.title}</h3>
                  <p className="author">{book.author}</p>
                  <div className="book-meta">
                    <span>{book.downloads || 0} marta yuklandi</span>
                    <span>{new Date(book.uploaded_at).toLocaleDateString('uz-UZ')}</span>
                  </div>

                  <a
                    href={book.file}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="download-btn"
                    onClick={() => handleDownload(book.id)}
                  >
                    Yuklab olish
                  </a>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Telegram bot reklama */}
        <div className="bot-promo">
          <p>Yangi kitob yuklash uchun botga o‘ting:</p>
          <a href="https://t.me/openbook_uz_bot" target="_blank" rel="noopener noreferrer" className="bot-link">
            @malumotlabot ga o‘tish
          </a>
        </div>
      </div>
    </div>
  );
}