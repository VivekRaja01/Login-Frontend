// === FILE: src/pages/Signin.jsx ===
import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { FaFacebookF } from "react-icons/fa";

export default function Signin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const navigate = useNavigate();

  // ✅ Signin Handler
  const handleSignin = async (e) => {
    e.preventDefault();
    setError("");

    const trimmedEmail = (email || "").trim().toLowerCase();
    const trimmedPassword = (password || "").trim();

    if (!trimmedEmail || !trimmedPassword) {
      setError("Please enter email/phone and password.");
      return;
    }

    try {
      const res = await axios.post("http://localhost:4000/api/login", {
        email: trimmedEmail,
        password: trimmedPassword,
      });

      if (res.data?.success) {
        // ✅ Save user session in localStorage
        localStorage.setItem("userEmail", trimmedEmail);
        if (rememberMe) {
          localStorage.setItem("rememberMe", "true");
        } else {
          localStorage.removeItem("rememberMe");
        }

        // ✅ Redirect to Home
        navigate("/home");
      } else {
        setError(res.data?.message || "Login failed.");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Invalid credentials.");
    }
  };

  // ✅ Facebook Login (Optional)
  const handleFacebookLogin = () => {
    window.location.href = "http://localhost:4000/auth/facebook";
  };

  const handleNeedHelp = () => {
    window.open("https://help.netflix.com/en/", "_blank");
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center relative px-4 sm:px-6 md:px-8"
      style={{
        backgroundImage: "url('/movies/signin-bg.jpeg')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-50"></div>

      {/* Login Box */}
      <div className="relative z-10 w-full max-w-md bg-[#0b0b0b]/90 border border-gray-800 rounded-lg shadow-xl overflow-hidden">
        {/* Header */}
        <div className="px-6 py-5 flex items-center justify-between">
          <div className="text-red-600 font-extrabold text-2xl">NETFLIX</div>
          <div className="hidden sm:flex items-center gap-2 text-gray-300">
            <span className="text-sm">New here?</span>
            <Link
              to="/signup"
              className="text-white font-semibold hover:underline"
            >
              Sign up
            </Link>
          </div>
        </div>

        {/* Form */}
        <div className="px-6 pb-8 pt-4">
          <h2 className="text-2xl font-bold mb-2 text-white">Sign In</h2>
          <p className="text-sm text-gray-400 mb-6">
            Sign in to continue to Netflix Home
          </p>

          <form onSubmit={handleSignin} className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Email or Phone Number"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="p-3 rounded bg-[#111] text-white border border-gray-700 outline-none focus:ring-2 focus:ring-red-600 placeholder-gray-500"
              autoComplete="email"
            />

            <div className="relative">
              <input
                type={show ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="p-3 rounded bg-[#111] text-white border border-gray-700 outline-none w-full focus:ring-2 focus:ring-red-600 placeholder-gray-500"
                autoComplete="current-password"
              />
              <button
                type="button"
                onClick={() => setShow((s) => !s)}
                className="absolute right-3 top-3 text-gray-400 hover:text-gray-200"
                aria-label="toggle password"
              >
                {show ? (
                  <AiOutlineEyeInvisible size={20} />
                ) : (
                  <AiOutlineEye size={20} />
                )}
              </button>
            </div>

            {error && (
              <div className="text-red-500 text-sm text-center bg-red-500/10 py-2 rounded">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="mt-2 bg-red-600 hover:bg-red-700 text-white py-3 rounded font-semibold transition-colors duration-300"
            >
              Sign In
            </button>
          </form>

          <div className="flex items-center justify-between text-gray-400 text-sm mt-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="accent-red-600"
              />
              Remember me
            </label>
            <button
              onClick={handleNeedHelp}
              className="hover:underline text-gray-300 hover:text-white"
            >
              Need help?
            </button>
          </div>

          <div className="my-6 border-t border-gray-700"></div>

          <button
            onClick={handleFacebookLogin}
            className="flex items-center justify-center gap-3 w-full bg-[#1877F2] hover:bg-[#165fbe] text-white py-3 rounded font-semibold transition-all duration-300 shadow-md"
          >
            <FaFacebookF size={20} /> Continue with Facebook
          </button>

          <div className="mt-6 text-center sm:hidden">
            <p className="text-sm text-gray-400">
              New to Netflix?{" "}
              <Link
                to="/signup"
                className="text-white hover:underline font-semibold"
              >
                Sign up now
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
