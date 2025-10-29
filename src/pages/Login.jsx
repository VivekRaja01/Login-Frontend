import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";

function Login({ setUserEmail }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const trimmedEmail = email.trim().toLowerCase();
    const trimmedPassword = password.trim();

    if (!trimmedEmail || !trimmedPassword) {
      setError("Please fill all fields.");
      return;
    }

    try {
      const res = await axios.post("http://localhost:4000/api/login", {
        email: trimmedEmail,
        password: trimmedPassword,
      });

      if (res.data.success) {
        setUserEmail(trimmedEmail);
        if (remember) localStorage.setItem("userEmail", trimmedEmail);
        else localStorage.removeItem("userEmail");
        navigate("/home"); // ✅ Redirect to Home
      }
    } catch (err) {
      setError(err.response?.data?.message || "Login failed. Try again.");
    }
  };

  return (
    <div className="relative w-full h-screen text-white">
      <video
        autoPlay
        loop
        muted
        className="absolute w-full h-full object-cover brightness-75"
        src="https://assets.nflxext.com/ffe/siteui/vlv3/1c32f9b0-8f6f-476f-94c3-444b8a4dc53f/IN-en-20240624-popsignuptwoweeks-perspective_alpha_website_medium.mp4"
      />
      <div className="absolute inset-0 bg-black bg-opacity-55 flex justify-center items-center p-4">
        <div className="bg-black/70 p-8 rounded-xl w-full max-w-md backdrop-blur-md">
          <h1 className="text-3xl font-bold mb-6 text-center">Sign In</h1>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="p-3 rounded bg-gray-700 focus:outline-none focus:ring-2 focus:ring-red-600"
            />
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="p-3 rounded w-full bg-gray-700 focus:outline-none focus:ring-2 focus:ring-red-600"
              />
              <span
                className="absolute right-3 top-3 cursor-pointer text-gray-400"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <AiOutlineEyeInvisible /> : <AiOutlineEye />}
              </span>
            </div>

            <div className="flex items-center justify-between text-sm text-gray-300">
              <label className="flex items-center gap-2">
                <input type="checkbox" checked={remember} onChange={() => setRemember(!remember)} />
                Remember Me
              </label>
              <a href="#" className="hover:underline">Need Help?</a>
            </div>

            {error && <p className="text-red-500 text-sm">{error}</p>}

            <button className="bg-red-600 hover:bg-red-700 py-3 rounded font-bold mt-2" type="submit">
              Sign In
            </button>
          </form>
          <p className="text-gray-400 text-sm mt-6 text-center">
            New to Netflix?{" "}
            <Link to="/signup" className="text-white hover:underline font-semibold">
              Sign up now
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
