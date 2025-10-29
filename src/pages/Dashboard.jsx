// frontend/src/pages/Dashboard.jsx
import React from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Dashboard({ userEmail, setUserEmail }) {
  const navigate = useNavigate();

  const handleLogout = async () => {
    const email = (userEmail || localStorage.getItem("userEmail") || "").trim().toLowerCase();
    try {
      await axios.post("http://localhost:4000/api/logout", { email });
    } catch (err) {
      console.warn("Logout API failed:", err?.response?.data || err.message);
    } finally {
      localStorage.removeItem("userEmail");
      setUserEmail("");
      navigate("/");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-black text-white p-4">
      <h1 className="text-4xl font-bold mb-4">Welcome</h1>
      <p className="text-lg mb-8">Logged in as: {userEmail || localStorage.getItem("userEmail")}</p>
      <button onClick={handleLogout} className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded-lg font-semibold">
        Logout
      </button>
    </div>
  );
}

export default Dashboard;
