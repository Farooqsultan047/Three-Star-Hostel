import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { User, Mail, Phone, Lock } from "lucide-react";

function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleRegister = (e) => {
    e.preventDefault();

    // ❌ validation
    if (!name || !email || !phone || !password || !confirmPassword) {
      alert("All fields are required");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    // ❌ already user exists
    const existingUser = JSON.parse(localStorage.getItem("user"));
    if (existingUser && existingUser.email === email) {
      alert("User already registered");
      return;
    }

    // ✅ save user
    const userData = {
      name,
      email,
      phone,
      password,
    };

    localStorage.setItem("user", JSON.stringify(userData));

    alert("Registered Successfully!");

    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4 py-10">

      <div className="w-full max-w-lg bg-white rounded-3xl shadow-xl p-8">

        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-emerald-700">
            Three Star Hostel
          </h1>

          <p className="text-slate-500 mt-3">
            Create your account and reserve your hostel accommodation in Mianwali.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleRegister} className="space-y-5">

          {/* Full Name */}
          <div>
            <label className="block mb-2 font-medium text-slate-700">
              Full Name
            </label>

            <div className="flex items-center border rounded-xl px-3">
              <User size={20} className="text-slate-400" />
              <input
                type="text"
                className="w-full p-3 outline-none"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block mb-2 font-medium text-slate-700">
              Email Address
            </label>

            <div className="flex items-center border rounded-xl px-3">
              <Mail size={20} className="text-slate-400" />
              <input
                type="email"
                className="w-full p-3 outline-none"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          {/* Phone */}
          <div>
            <label className="block mb-2 font-medium text-slate-700">
              Phone Number
            </label>

            <div className="flex items-center border rounded-xl px-3">
              <Phone size={20} className="text-slate-400" />
              <input
                type="tel"
                className="w-full p-3 outline-none"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block mb-2 font-medium text-slate-700">
              Password
            </label>

            <div className="flex items-center border rounded-xl px-3">
              <Lock size={20} className="text-slate-400" />
              <input
                type="password"
                className="w-full p-3 outline-none"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block mb-2 font-medium text-slate-700">
              Confirm Password
            </label>

            <div className="flex items-center border rounded-xl px-3">
              <Lock size={20} className="text-slate-400" />
              <input
                type="password"
                className="w-full p-3 outline-none"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-xl font-semibold transition"
          >
            Create Account
          </button>

        </form>

        {/* Footer */}
        <p className="text-center mt-6 text-slate-600">
          Already have an account?
          <span
            onClick={() => navigate("/login")}
            className="text-emerald-600 font-medium cursor-pointer ml-1"
          >
            Login
          </span>
        </p>

      </div>

    </div>
  );
}

export default Register;