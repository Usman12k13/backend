import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Logo from "../assets/images/UsmanLogo.jpg"; // ✅ Logo import
import "../CSS/Signup.css"; // ✅ Import CSS

const Signup = () => { // Removed setUser as it won't log in immediately
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { name, email, password, confirmPassword } = form;

    if (!name || !email || !password || !confirmPassword) {
      toast.error("❌ Please fill in all fields");
      return;
    }

    if (password !== confirmPassword) {
      toast.error("❌ Passwords do not match");
      return;
    }

    try {
      await axios.post("http://localhost:3001/api/auth/register", {
        name,
        email,
        password,
      });

      toast.success("✅ Account created successfully! Redirecting to login...");
      setForm({ name: "", email: "", password: "", confirmPassword: "" });

      // Redirect to login page instead of dashboard
      setTimeout(() => navigate("/login"), 2000);
    } catch (err) {
      console.log("❌ Signup error:", err.response?.data || err);
      toast.error(
        err.response?.data?.error || "❌ Something went wrong. Try again."
      );
    }
  };

  return (
    <div className="signup-container">
      <ToastContainer position="top-center" autoClose={2000} />
      <div className="signup-card">
        {/* Logo */}
        <img src={Logo} alt="Logo" className="signup-logo" />

        {/* Heading */}
        <h3 className="signup-title">Signup</h3>

        <form onSubmit={handleSubmit} className="signup-form">
          {/* Full Name */}
          <label>Full Name</label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Enter your full name"
            required
          />

          {/* Email */}
          <label>Email Address</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Enter your email"
            required
          />

          {/* Password */}
          <label>Password</label>
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Enter a password"
            required
          />

          {/* Confirm Password */}
          <label>Confirm Password</label>
          <input
            type="password"
            name="confirmPassword"
            value={form.confirmPassword}
            onChange={handleChange}
            placeholder="Re-enter password"
            required
          />

          <button type="submit" className="btn-signup">
            Create Account
          </button>
        </form>

        <p className="signup-text">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
