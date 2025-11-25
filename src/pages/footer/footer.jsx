// Footer.jsx
import React from 'react';
import Logo from '../../assets/images/logo.png';
import './footer.css';

export default function Footer() {
  return (
    <footer className="modern-footer">
      <div className="footer-grid">

        {/* 1 – Logo + Tavsif */}
        <div className="footer-col brand-col">
          <div className="logo-section">
            <img src={Logo} alt="Saxifa" />
            <h2>Saxifa</h2>
          </div>
          <p>O‘zbekistondagi eng katta raqamli kutubxona. Millionlab kitoblar – bir marta bosish masofasida.</p>
          
          <div className="socials">
            <a href="#">Telegram</a>
            <a href="#">Instagram</a>
            <a href="#">YouTube</a>
          </div>
        </div>

        {/* 2 – Havolalar */}
        <div className="footer-col links-col">
          <div className="links-group">
            <h4>Kutubxona</h4>
            <a href="#">Yangi kelganlar</a>
            <a href="#">Eng ko‘p o‘qilgan</a>
            <a href="#">Janrlar</a>
            <a href="#">Mualliflar</a>
          </div>

          <div className="links-group">
            <h4>Kompaniya</h4>
            <a href="#">Biz haqimizda</a>
            <a href="#">Jamoa</a>
            <a href="#">Blog</a>
            <a href="#">Ish o‘rinl incorrect</a>
          </div>

          <div className="links-group">
            <h4>Yordam</h4>
            <a href="#">Savollar</a>
            <a href="#">Foydalanish shartlari</a>
            <a href="#">Maxfiylik</a>
            <a href="#">Aloqa</a>
          </div>
        </div>

        {/* 3 – Newsletter */}
        <div className="footer-col newsletter-col">
          <h3>Yangiliklardan xabardor bo‘ling</h3>
          <p>Yangi kitoblar, aksiyalar va maxsus takliflar – birinchi bo‘lib sizga!</p>
          
          <form className="subscribe-form">
            <input type="email" placeholder="Email manzilingiz" />
            <button type="submit">Obuna bo‘lish</button>
          </form>
        </div>

      </div>

      <div className="footer-bottom-line">
        <p>© 2025 Saxifa. Barcha huquqlar himoyalangan.</p>
        <p>Made with <span className="heart">♥</span> in Uzbekistan</p>
      </div>
    </footer>
  );
}