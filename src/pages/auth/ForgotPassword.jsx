// src/pages/auth/ForgotPassword.jsx

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { findUserByEmail } from "../../utils/usersDB";   // MUHIM!
import { showToast } from "../../components/Toast";
import "./Auth.css"; // yoki "../../auth/Auth.css"

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const mail = email.trim();

    if (!mail) {
      showToast("Email kiriting", "warning");
      return;
    }
    if (!mail.includes("@")) {
      showToast("To‘g‘ri email kiriting", "warning");
      return;
    }

    setLoading(true);

    // 1.2 sekund kutamiz (go‘yoki email yuborilyapti)
    await new Promise(r => setTimeout(r, 1200));

    // app_users dan qidiramiz!
    const user = findUserByEmail(email);

    if (!user) {
      showToast("Bu email bilan hisob topilmadi", "error");
      setEmail("");
      setLoading(false);
      return;
    }

    // Bu yerda haqiqiy email yuborish bo‘ladi (hozircha simulyatsiya)
    console.log("Tiklash havolasi yuborildi →", user.email);
    showToast("Parol tiklash havolasi emailingizga yuborildi!", "success");

    setEmail(""); // tozalaymiz
    setLoading(false);

    // 2.5 sekunddan keyin login sahifasiga o‘tamiz
    setTimeout(() => {
      navigate("/login");
    }, 2500);
  };

  return (
    <div className="auth-page">
      <div className="auth-card">

   

        <div className="auth-header">
          <h1>Parolni tiklash</h1>
          <p>Emailingizni kiriting – tiklash havolasi yuboriladi</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <input
            type="email"
            placeholder="siz@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={loading}
            style={{ marginBottom: "16px" }}
          />

          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? "Yuborilmoqda..." : "Havolani yuborish"}
          </button>
        </form>

        <div className="auth-footer">
          Hisobingiz esingizga tushdimi?{" "}
          <span onClick={() => navigate("/login")} style={{ color: "#ec9aff", cursor: "pointer" }}>
            Kirish
          </span>
        </div>

      </div>
    </div>
  );
}