// src/components/Captcha.jsx (oxirgi versiya)
import React, { useState, useEffect } from 'react';
import './Captcha.css';
export default function Captcha({ onVerify }) {
  const [captchaText, setCaptchaText] = useState('');
  const [userInput, setUserInput] = useState('');
  const [isVerified, setIsVerified] = useState(false);

  const generateCaptcha = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789';
    let result = '';
    for (let i = 0; i < 6; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setCaptchaText(result);
    setUserInput('');
    setIsVerified(false);
    onVerify(false);
  };

  useEffect(() => {
    generateCaptcha();
  }, []);

  const handleVerify = () => {
    if (userInput.trim().toLowerCase() === captchaText.toLowerCase()) {
      setIsVerified(true);
      onVerify(true);
    } else {
      alert('CAPTCHA noto‘g‘ri! Qayta urining.');
      generateCaptcha();
    }
  };

  return (
    <div className={`captcha-container ${isVerified ? 'success' : ''}`}>
      <div className="captcha-box">
        <span className="captcha-text">{captchaText}</span>
    
      </div>

      <input
        type="text"
        placeholder="Yuqoridagi matnni kiriting"
        value={userInput}
        onChange={(e) => setUserInput(e.target.value)}
        className="captcha-input"
        maxLength="6"
        disabled={isVerified}
      />

      <button 
        onClick={handleVerify} 
        className="captcha-btn"
        disabled={isVerified || !userInput.trim()}
      >
        {isVerified ? 'Tasdiqlandi' : 'Tasdiqlash'}
      </button>
    </div>
  );
}