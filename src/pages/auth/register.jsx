// src/pages/auth/Register.jsx   ← O‘zingizning Captcha komponenti bilan

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { addUser } from '../../utils/usersDB';

// YANGI: O‘zingiz yaratgan Captcha komponenti
import Captcha from '../../components/captcha';

import './Auth.css';

export default function Register() {
  const [name, setName] = useState('');
  const [login, setLogin] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [captchaVerified, setCaptchaVerified] = useState(false); // ← muhim!

  const { login: loginUser } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleCaptchaVerify = (verified) => {
    setCaptchaVerified(verified);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Oddiy validatsiya
    if (!name.trim() || !login.trim() || !email.trim() || !password) {
      showToast('Barcha maydonlarni to‘ldiring', 'error');
      return;
    }

    if (password.length < 6) {
      showToast('Parol kamida 6 ta belgidan iborat bo‘lishi kerak', 'error');
      return;
    }

    // CAPTCHA tekshiruvi
    if (!captchaVerified) {
      showToast('Iltimos, CAPTCHA ni tasdiqlang', 'error');
      return;
    }

    setLoading(true);

    try {
      // Simulyatsiya: 1.5 sekund kutish
      await new Promise(r => setTimeout(r, 1500));

      const newUser = {
        name: name.trim(),
        login: login.trim(),
        email: email.trim(),
        password: password, // real loyihada bcrypt bilan hash qiling!
        role: 'user',
        avatar: `https://i.pravatar.cc/150?u=${login.trim()}`
      };

      addUser(newUser);

      // Avto-login
      loginUser({
        name: newUser.name,
        login: newUser.login,
        email: newUser.email,
        avatar: newUser.avatar,
        role: newUser.role,
      });

      showToast('Muvaffaqiyatli ro‘yxatdan o‘tdingiz!', 'success');
      navigate('/', { replace: true });

    } catch (err) {
      showToast('Xatolik yuz berdi. Qayta urining.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <h1>Ro‘yxatdan o‘tish</h1>
          <p>Yangi hisob yarating</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <input
            type="text"
            placeholder="Ismingiz"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            disabled={loading}
            autoFocus
          />

          <input
            type="text"
            placeholder="Login (foydalanuvchi nomi)"
            value={login}
            onChange={(e) => setLogin(e.target.value)}
            required
            disabled={loading}
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            disabled={loading}
          />

          <input
            type="password"
            placeholder="Parol (kamida 6 belgi)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            disabled={loading}
            minLength="6"
          />

          {/* O‘ZIMIZNING CAPTCHA */}
          <div style={{ margin: '25px 0' }}>
            <Captcha onVerify={handleCaptchaVerify} />
          </div>

          <button 
            type="submit" 
            className="submit-btn" 
            disabled={loading || !captchaVerified}
          >
            {loading ? (
              <span className="dot-loader">
                <span></span><span></span><span></span>
              </span>
            ) : (
              'Ro‘yxatdan o‘tish'
            )}
          </button>
        </form>

        <div className="auth-footer">
          <p>
            Allaqachon hisobingiz bormi? <Link to="/login">Kirish</Link>
          </p>
        </div>
      </div>
    </div>
  );
}