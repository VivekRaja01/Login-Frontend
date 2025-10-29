import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { FaFacebookF } from "react-icons/fa";

export default function Signup() {
  const [identifier, setIdentifier] = useState(""); // ✅ email or phone in one box
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const trimmedIdentifier = identifier.trim();
    const trimmedPassword = password.trim();
    const trimmedConfirm = confirmPassword.trim();

    // ✅ Validation
    if (!trimmedIdentifier || !trimmedPassword || !trimmedConfirm) {
      setError("Please fill in all fields.");
      return;
    }

    if (trimmedPassword !== trimmedConfirm) {
      setError("Passwords do not match.");
      return;
    }

    // ✅ Detect if identifier is email or phone
    const isEmail = trimmedIdentifier.includes("@");
    const isPhone = /^[+0-9\s-]{6,20}$/.test(trimmedIdentifier); // check if numeric or +91 type

    if (!isEmail && !isPhone) {
      setError("Please enter a valid email or phone number.");
      return;
    }

    const payload = {
      email: isEmail ? trimmedIdentifier.toLowerCase() : null,
      phone: isPhone ? trimmedIdentifier : null,
      password: trimmedPassword,
    };

    try {
      const res = await axios.post("http://localhost:4000/api/signup", payload);
      if (res.data?.success) {
        setSuccess("Signup successful! Redirecting to Sign In...");
        setTimeout(() => navigate("/signin"), 1500);
      } else {
        setError(res.data?.message || "Signup failed. Try again.");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Signup failed. Try again.");
    }
  };

  const handleFacebookSignup = () => {
    window.location.href = "http://localhost:4000/auth/facebook";
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-black bg-cover bg-center px-4 sm:px-6 md:px-8 relative"
      style={{
        backgroundImage: "url('/movies/background.jpeg')", // ✅ from public folder
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      <div className="w-full max-w-md bg-[#0b0b0b]/90 border border-gray-800 rounded-lg shadow-xl overflow-hidden relative z-10">
        {/* Header */}
        <div className="px-6 py-5 flex items-center justify-between">
          <div className="text-red-600 font-extrabold text-2xl">NETFLIX</div>
          <div className="hidden sm:flex items-center gap-2 text-gray-300">
            <span className="text-sm">Already have an account?</span>
            <Link to="/signin" className="text-white font-semibold hover:underline">
              Sign in
            </Link>
          </div>
        </div>

        {/* Form */}
        <div className="px-6 pb-8 pt-4">
          <h2 className="text-2xl font-bold mb-2 text-white">Create Account</h2>
          <p className="text-sm text-gray-400 mb-6">
            Join Netflix to watch unlimited movies and shows.
          </p>

          <form onSubmit={handleSignup} className="flex flex-col gap-4">
            {/* ✅ Combined Email / Phone Field */}
            <input
              type="text"
              placeholder="Email or Phone Number"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              className="p-3 rounded bg-[#111] text-white border border-gray-700 outline-none focus:ring-2 focus:ring-red-600 placeholder-gray-500"
            />

            {/* Password */}
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="p-3 rounded bg-[#111] text-white border border-gray-700 outline-none w-full focus:ring-2 focus:ring-red-600 placeholder-gray-500"
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                className="absolute right-3 top-3 text-gray-400 hover:text-gray-200"
              >
                {showPassword ? <AiOutlineEyeInvisible size={20} /> : <AiOutlineEye size={20} />}
              </button>
            </div>

            {/* Confirm Password */}
            <div className="relative">
              <input
                type={showConfirm ? "text" : "password"}
                placeholder="Confirm Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="p-3 rounded bg-[#111] text-white border border-gray-700 outline-none w-full focus:ring-2 focus:ring-red-600 placeholder-gray-500"
              />
              <button
                type="button"
                onClick={() => setShowConfirm((s) => !s)}
                className="absolute right-3 top-3 text-gray-400 hover:text-gray-200"
              >
                {showConfirm ? <AiOutlineEyeInvisible size={20} /> : <AiOutlineEye size={20} />}
              </button>
            </div>

            {/* Error or Success */}
            {error && (
              <div className="text-red-500 text-sm text-center bg-red-500/10 py-2 rounded">
                {error}
              </div>
            )}
            {success && (
              <div className="text-green-500 text-sm text-center bg-green-500/10 py-2 rounded">
                {success}
              </div>
            )}

            {/* Signup Button */}
            <button
              type="submit"
              className="mt-2 bg-red-600 hover:bg-red-700 text-white py-3 rounded font-semibold transition-colors duration-300"
            >
              Sign Up
            </button>
          </form>

          {/* Divider */}
          <div className="my-6 border-t border-gray-700"></div>

          {/* Facebook Signup */}
          <button
            onClick={handleFacebookSignup}
            className="flex items-center justify-center gap-3 w-full bg-[#1877F2] hover:bg-[#165fbe] text-white py-3 rounded font-semibold transition-all duration-300 shadow-md"
          >
            <FaFacebookF size={20} /> Continue with Facebook
          </button>

          {/* Mobile Signin Link */}
          <div className="mt-6 text-center sm:hidden">
            <p className="text-sm text-gray-400">
              Already have an account?{" "}
              <Link to="/signin" className="text-white hover:underline font-semibold">
                Sign in now
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
