import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { User, Lock } from "lucide-react";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
      alert("No account found. Please register first.");
      return;
    }

    if (user.email !== email || user.password !== password) {
      alert("Invalid email or password");
      return;
    }

    // ✅ SAFE AUTH STORE (IMPORTANT FIX)
    localStorage.setItem("auth", JSON.stringify(true));

    console.log("AUTH:", localStorage.getItem("auth"));

    // ✅ correct route
    navigate("/home");
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">

      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl p-8 border-t-4 border-emerald-600">

        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-emerald-600">
            Three Star Hostel
          </h1>

          <p className="text-slate-500 mt-2">
            Login to your account
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
    
          {/* Email */}
          <div>
            <label className="block mb-2 font-medium text-slate-700">
              Email Address
            </label>

            <div className="flex items-center border rounded-xl px-3 focus-within:border-emerald-500">
              <User className="text-slate-400" size={20} />

              <input
                type="email"
                placeholder="Enter Email"
                className="w-full p-3 outline-none"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block mb-2 font-medium text-slate-700">
              Password
            </label>

            <div className="flex items-center border rounded-xl px-3 focus-within:border-emerald-500">
              <Lock className="text-slate-400" size={20} />

              <input
                type="password"
                placeholder="Enter Password"
                className="w-full p-3 outline-none"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-emerald-600 text-white py-3 rounded-xl hover:bg-emerald-700 transition font-semibold"
          >
            Login
          </button>

        </form>

        <p className="text-center mt-6 text-slate-600">
          Don't have an account?
          <span
            onClick={() => navigate("/register")}
            className="text-emerald-600 cursor-pointer ml-1 font-medium"
          >
            Register
          </span>
        </p>

      </div>

    </div>
  );
}

export default Login;