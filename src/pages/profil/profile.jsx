import React, { useContext, useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from '../../context/AuthContext';
import toast from "react-hot-toast";
import "./profile.css";

export default function Profile() {
  const { user, logout, updateUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const [isEditing, setIsEditing] = useState(false);
  const [avatarPreview, setAvatarPreview] = useState(user?.avatar || "/default-avatar.png");

  const [formData, setFormData] = useState({
    name: user?.name || "",
    fullName: user?.fullName || "",
    email: user?.email || "",
    login: user?.login || "",
    password: "",
    confirmPassword: "",
  });

  // user o‘zgarsa → formani yangilash
  useEffect(() => {
    if (user) {
      setAvatarPreview(user.avatar || "/default-avatar.png");
      setFormData({
        name: user.name || "",
        fullName: user.fullName || "",
        email: user.email || "",
        login: user.login || "",
        password: "",
        confirmPassword: "",
      });
    } else {
      navigate("/login");
    }
  }, [user, navigate]);

  if (!user) return null;

  // Avatar yuklash
  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Faqat rasm yuklang!");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64 = reader.result;
      setAvatarPreview(base64);
      updateUser({ avatar: base64 }); // localStorage ga saqlanadi
      toast.success("Avatar yangilandi!");
    };
    reader.readAsDataURL(file);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // SAQLASH – ENG ASOSIY QISM
  const handleSave = () => {
    // Validatsiya
    if (!formData.name.trim() || !formData.login.trim() || !formData.email.trim()) {
      toast.error("Ism, login va email to‘ldirilishi shart!");
      return;
    }

    if (formData.password && formData.password !== formData.confirmPassword) {
      toast.error("Parollar mos emas!");
      return;
    }

    if (formData.password && formData.password.length < 6) {
      toast.error("Parol kamida 6 belgi bo‘lishi kerak!");
      return;
    }

    // Yangi ma'lumotlarni updateUser orqali saqlash
    const updatedData = {
      name: formData.name.trim(),
      fullName: formData.fullName.trim() || null,
      email: formData.email.trim(),
      login: formData.login.trim(),
    };

    // Agar parol kiritilgan bo‘lsa (faqat demo uchun saqlaymiz)
    if (formData.password) {
      updatedData.password = formData.password; // backend bo‘lsa shu yerda hash qilinadi
    }

    updateUser(updatedData); // AuthContext → localStorage → hammasi yangilanadi!

    setIsEditing(false);
    toast.success("Profil muvaffaqiyatli yangilandi!");
  };

  return (
    <div className="profile-page">
      {/* NAVBAR */}
      <nav className="navbar">
        <Link to="/" className="logo">Saxifa.uz</Link>
        <div className="nav-links">
          <Link to="/">Bosh sahifa</Link>
          <Link to="/books">Kitoblar</Link>
          <Link to="/profile" className="active">Profil</Link>
        </div>
        <div className="user-menu">
          <img src={avatarPreview} alt="avatar" className="user-avatar" />
          <span className="user-name">{user.name}</span>
          <button onClick={logout} className="logout-btn">Chiqish</button>
        </div>
      </nav>

      <div className="profile-container">
        <div className="profile-card">
          <div className="profile-header">
            <div className="avatar-wrapper">
              <img src={avatarPreview} alt="Avatar" className="profile-avatar" />
              <label className="avatar-overlay">
                Change
                <input type="file" accept="image/*" onChange={handleAvatarChange} />
              </label>
            </div>
            <h1>{user.name}</h1>
            <p className="user-login">@{user.login}</p>
          </div>

          <div className="profile-body">
            <div className="info-grid">
              <div className="info-item">
                <span className="label">Username</span>
                {isEditing ? (
                  <input type="text" name="login" value={formData.login} onChange={handleChange} className="edit-input" />
                ) : (
                  <h3>@{user.login}</h3>
                )}
              </div>

              <div className="info-item">
                <span className="label">Ismi</span>
                {isEditing ? (
                  <input type="text" name="name" value={formData.name} onChange={handleChange} className="edit-input" />
                ) : (
                  <h3>{user.name}</h3>
                )}
              </div>

              <div className="info-item">
                <span className="label">To‘liq ism</span>
                {isEditing ? (
                  <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} className="edit-input" placeholder="Majburiy emas" />
                ) : (
                  <h3>{user.fullName || "Kiritilmagan"}</h3>
                )}
              </div>

              <div className="info-item">
                <span className="label">Email</span>
                {isEditing ? (
                  <input type="email" name="email" value={formData.email} onChange={handleChange} className="edit-input" />
                ) : (
                  <h3>{user.email}</h3>
                )}
              </div>

              {isEditing && (
                <>
                  <div className="info-item">
                    <span className="label">Yangi parol</span>
                    <input type="password" name="password" value={formData.password} onChange={handleChange} className="edit-input" placeholder="Bo‘sh qoldirsangiz o‘zgarmaydi" />
                  </div>
                  <div className="info-item">
                    <span className="label">Parolni tasdiqlang</span>
                    <input type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} className="edit-input" />
                  </div>
                </>
              )}
            </div>

            <div className="action-buttons">
              {isEditing ? (
                <>
                  <button onClick={handleSave} className="btn-edit">Saqlash</button>
                  <button onClick={() => setIsEditing(false)} className="btn-password">Bekor qilish</button>
                </>
              ) : (
                <button onClick={() => setIsEditing(true)} className="btn-edit full-width">
                  Profilni tahrirlash
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}