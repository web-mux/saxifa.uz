// pages/admin/Dashboard.jsx
import React from "react";

const AdminDashboard = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Admin Panelga Xush Kelibsiz!</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-xl font-semibold">Jami kitoblar</h3>
          <p className="text-4xl font-bold text-indigo-600 mt-2">1,248</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-xl font-semibold">Foydalanuvchilar</h3>
          <p className="text-4xl font-bold text-green-600 mt-2">8,592</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-xl font-semibold">Bugun tashriflar</h3>
          <p className="text-4xl font-bold text-purple-600 mt-2">342</p>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;