// src/components/Navbar.jsx   ← YANGI MUKAMMAL VERSIYA

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from "../../context/AuthContext.jsx";
import { useToast } from '../../context/ToastContext';
import { useTranslation } from 'react-i18next';   // YANGI
import Logo from '../../assets/images/logo.png';
import './navbar.css';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { showToast } = useToast();
  const { t, i18n } = useTranslation();           // YANGI – tarjima va til o‘zgartirish
  const navigate = useNavigate();

  const [langOpen, setLangOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Tillarni i18n dan olamiz – endi o‘zbekcha, ruscha, inglizcha bo‘ladi
  const languages = [
    { code: 'uz',  flag: 'UZ' },
    { code: 'ru',  flag: 'RU' },
    { code: 'en', flag: 'EN' },
  ];

  const currentLang = i18n.language || 'uz';

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    setLangOpen(false);
    showToast(`Til o‘zgartirildi: ${languages.find(l => l.code === lng).name}`, 'info');
  };

  const handleLogout = () => {
    logout();
    showToast(t('logout_success') || 'Chiqish muvaffaqiyatli!', 'info');
    setMobileMenuOpen(false);
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="nav-container">

        {/* LOGO */}
        <Link to="/" className="nav-logo">
          <img src={Logo} alt="Saxifa" />
          <span>Saxifa.uz</span>
        </Link>

        {/* Desktop qidiruv */}
        <div className="search-desktop">
          <input type="text" placeholder={'Kitob nomi yoki muallif...'} />
        </div>

        {/* O‘NG TARAF */}
        <div className="nav-right">

          {/* TIL ALMASHTIRISH */}
          <div className="lang-selector" onClick={() => setLangOpen(!langOpen)}>
            <span className="lang-text">
              {languages.find(l => l.code === currentLang)?.flag} {/* Bayroq */}
            </span>
            <svg className={`arrow ${langOpen ? 'open' : ''}`} viewBox="0 0 24 24">
              <polyline points="6 9 12 15 18 9" />
            </svg>

            {langOpen && (
              <div className="lang-dropdown">
                {languages.map(l => (
                  <div
                    key={l.code}
                    className={`lang-item ${currentLang === l.code ? 'active' : ''}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      changeLanguage(l.code);
                    }}
                  >
                    <span className="flag">{l.flag}</span>
                    <span>{l.name}</span>
                    {currentLang === l.code && <span className="check">Check</span>}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* PROFIL YOKI KIRISH */}
          {user ? (
            <div className="user-profile">
              <img 
                src={user.avatar || `https://i.pravatar.cc/80?u=${user.login}`} 
                alt={user.name} 
              />
              <span>{user.name || user.login}</span>

              {/* DROPDOWN */}
              <div className="profile-dropdown">
                <Link to="/profile" className="dropdown-link">
                  {t('profile') || 'Profil'}
                </Link>
                {user.role === 'admin' && (
                  <Link to="/admin" className="dropdown-link admin">
                    {t('admin_panel') || 'Admin Panel'}
                  </Link>
                )}
                <Link to="/my-books" className="dropdown-link">
                  {t('my_books') || 'Mening kitoblarim'}
                </Link>
                <button onClick={handleLogout} className="dropdown-logout">
                  {t('logout') || 'Chiqish'}
                </button>
              </div>
            </div>
          ) : (
            <div className="auth-buttons">
              <Link to="/login" className="login-btn">{t('login') || 'Kirish'}</Link>

            </div>
          )}

          {/* MOBILE TOGGLE */}
          <button 
            className="mobile-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      <div className={`mobile-menu ${mobileMenuOpen ? 'open' : ''}`}>
        <div className="mobile-search">
          <input type="text" placeholder={t('search_placeholder') || 'Kitob qidiring...'} />
        </div>
        <Link to="/" onClick={() => setMobileMenuOpen(false)}>{t('home') || 'Bosh sahifa'}</Link>
        <Link to="/books" onClick={() => setMobileMenuOpen(false)}>{t('books') || 'Kitoblar'}</Link>
        <Link to="/about" onClick={() => setMobileMenuOpen(false)}>{t('about') || 'Biz haqimizda'}</Link>

        {user && (
          <>
            <div className="mobile-user-info">
              <img src={user.avatar || `https://i.pravatar.cc/80?u=${user.login}`} alt={user.name} />
              <span>{user.name || user.login}</span>
            </div>
            <Link to="/profile" onClick={() => setMobileMenuOpen(false)}>{t('profile') || 'Profil'}</Link>
            {user.role === 'admin' && (
              <Link to="/admin" onClick={() => setMobileMenuOpen(false)} className="admin-mobile">
                {t('admin_panel') || 'Admin Panel'}
              </Link>
            )}
            <button onClick={handleLogout} className="mobile-logout-btn">
              {t('logout') || 'Chiqish'}
            </button>
          </>
        )}

        {!user && (
          <>
            <Link to="/login" onClick={() => setMobileMenuOpen(false)} className="mobile-auth">
              {t('login') || 'Kirish'}
            </Link>
           
          </>
        )}
      </div>
    </nav>
  );
}