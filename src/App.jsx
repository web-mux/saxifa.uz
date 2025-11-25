import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/auth/login";
import Register from "./pages/auth/register";
import Navbar from "./pages/navbar/navbar";
import Footer from "./pages/footer/Footer";
import Home from "./pages/home/home";
import Books from "./pages/books/Books";
import Profile from "./pages/profil/profile";
import NotFound from "./pages/404/NotFound";
import ForgotPassword from "./pages/auth/ForgotPassword";

// ======= YANGI ADMIN PANEL KOMPONENTLARI =======
import AdminLayout from "./pages/admin/AdminLayout";
import AdminDashboard from "./pages/admin/Dashboard";
// import AdminBooks from "./pages/admin/books/Books";
// import AdminUsers from "./pages/admin/users/Users";
// import AdminSettings from "./pages/admin/Settings";

// Oddiy foydalanuvchi layouti
const UserLayout = () => (
  <>
    <Navbar />
    <main className="main-content min-h-screen">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/books" element={<Books />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/forgot" element={<ForgotPassword />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </main>
    <Footer />
  </>
);

// Admin himoyalangan route (faqat login bo‘lgan admin ko‘ra oladi)
const ProtectedAdminRoute = ({ children }) => {
  const isAdmin = localStorage.getItem("isAdmin") === "true"; // yoki token orqali tekshiring
  const token = localStorage.getItem("token");

  if (!token || !isAdmin) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

function App() {
  return (
    <div className="app-container">
      <Routes>
        {/* Oddiy foydalanuvchi sahifalari */}
        <Route path="/*" element={<UserLayout />} />

        {/* ADMIN PANEL – faqat /admin orqali */}
        <Route
          path="/admin"
          element={
            <ProtectedAdminRoute>
              <AdminLayout />
            </ProtectedAdminRoute>
          }
        >
          <Route index element={<AdminDashboard />} />
          {/* <Route path="books" element={<AdminBooks />} /> */}
          {/* <Route path="users" element={<AdminUsers />} />
          <Route path="settings" element={<AdminSettings />} /> */}
        </Route>
      </Routes>
    </div>
  );
}

export default App;