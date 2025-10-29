import React, { useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

export default function FacebookSuccess() {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const email = params.get("email");

    if (email) {
      // Store user session
      localStorage.setItem("userEmail", email);
      // Redirect after a short delay
      setTimeout(() => navigate("/home"), 1500);
    } else {
      navigate("/signin");
    }
  }, [location, navigate]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-[#000000] via-[#111111] to-[#1a1a1a] text-white text-center px-4">
      {/* ✅ Animated loading circle */}
      <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-6"></div>

      <h2 className="text-2xl sm:text-3xl font-semibold mb-2">
        Signing you in via Facebook...
      </h2>
      <p className="text-gray-400 text-sm sm:text-base">
        Please wait a moment while we complete your login.
      </p>

      {/* ✅ Responsive layout notice */}
      <div className="absolute bottom-4 text-xs text-gray-500">
        Works on all devices — mobile, tablet, and desktop.
      </div>
    </div>
  );
}
