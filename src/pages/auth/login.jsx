// src/pages/auth/Login.jsx   ← Mukammal versiya

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

// To‘g‘ri – faqat useAuth ishlatamiz!
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { getUsers } from '../../utils/usersDB';
import './Auth.css';

export default function Login() {
  const [loginInput, setLoginInput] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  // To‘g‘ri – useAuth orqali olamiz
  const { login: loginUser } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Simulyatsiya
      await new Promise(r => setTimeout(r, 1200));

      const users = getUsers();
      const foundUser = users.find(u =>
        (u.login === loginInput.trim() || u.email === loginInput.trim()) &&
        u.password === password
      );

      if (foundUser) {
        loginUser({
          name: foundUser.name,
          login: foundUser.login,
          email: foundUser.email,
          avatar: foundUser.avatar || `https://i.pravatar.cc/150?u=${foundUser.login}`,
          role: foundUser.role || 'user',
        });

        showToast('Muvaffaqiyatli kirildi!', 'success');
        navigate('/', { replace: true });
      } else {
        showToast('Login yoki parol noto‘g‘ri!', 'error');
      }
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
          <h1>Kirish</h1>
          <p>Hisobingizga xush kelibsiz</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <input
            type="text"
            placeholder="Login yoki Email"
            value={loginInput}
            onChange={(e) => setLoginInput(e.target.value)}
            required
            disabled={loading}
            autoFocus
          />

          <input
            type="password"
            placeholder="Parol"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            disabled={loading}
          />

          <div className="form-options">
            <Link to="/forgot" className="forgot-link">
              Parolni unutdingizmi?
            </Link>
          </div>

          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? (
              <span className="dot-loader">
                <span></span>
                <span></span>
                <span></span>
              </span>
            ) : (
              'Kirish'
            )}
          </button>
        </form>

        <div className="auth-footer">
          <p>
            Hali hisobingiz yo‘qmi?{' '}
            <Link to="/register">Ro‘yxatdan o‘tish</Link>
          </p>
        </div>
      </div>
    </div>
  );
}