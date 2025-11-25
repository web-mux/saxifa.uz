// pages/admin/AdminLayout.jsx
import React from "react";
import { Outlet, Link, useLocation } from "react-router-dom";

const AdminLayout = () => {
  const location = useLocation();

  const menu = [
    { name: "Dashboard", path: "/admin" },
    { name: "Kitoblar", path: "/admin/books" },
    { name: "Foydalanuvchilar", path: "/admin/users" },
    { name: "Sozlamalar", path: "/admin/settings" },
  ];

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-64 bg-indigo-800 text-white">
        <div className="p-6 text-2xl font-bold border-b border-indigo-700">
          ADMIN PANEL
        </div>
        <nav className="mt-6">
          {menu.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`block py-3 px-6 hover:bg-indigo-700 transition ${
                location.pathname === item.path ? "bg-indigo-900 border-l-4 border-white" : ""
              }`}
            >
              {item.name}
            </Link>
          ))}
          <button
            onClick={() => {
              localStorage.clear();
              window.location.href = "/login";
            }}
            className="block w-full text-left py-3 px-6 hover:bg-red-700 transition mt-10"
          >
            Chiqish
          </button>
        </nav>
      </div>

      {/* Asosiy kontent */}
      <div className="flex-1 overflow-auto">
        <div className="p-8">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AdminLayout;