import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import axios from 'axios';
import Logo from "../assets/images/UsmanLogo.jpg";
import '../CSS/Login.css';
import ForgotPasswordModal from './ForgotPasswordModal'; // ✅ Forgot password modal

function Login({ setUser }) {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { email, password } = formData;
    if (!email || !password) return toast.error('❌ Please enter both email and password');

    try {
      const res = await axios.post('http://localhost:3001/api/auth/login', { email, password });
      if (res.data.token) localStorage.setItem('token', res.data.token);
      localStorage.setItem('loggedInUser', JSON.stringify(res.data.user));
      setUser(res.data.user);
      toast.success('✅ Login successful!');
      setFormData({ email: '', password: '' });
      setTimeout(() => navigate('/useraccount'), 2000);
    } catch (err) {
      toast.error(err.response?.data?.error || '❌ Invalid credentials.');
    }
  };

  return (
    <div className="login-container">
      <ToastContainer position="top-center" autoClose={2000} />
      <div className="login-card">
        <img src={Logo} alt="Logo" className="login-logo" />
        <h3 className="login-title">Login</h3>
        <form onSubmit={handleSubmit} className="login-form">
          <label>Email</label>
          <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Email Address" required />
          <label>Password</label>
          <input type="password" name="password" value={formData.password} onChange={handleChange} placeholder="Password" required />
          <button type="submit" className="btn-login">Login</button>
        </form>

        <p className="forgot-password" onClick={() => setShowModal(true)} style={{ cursor: 'pointer', marginTop: '10px', color: '#667eea' }}>
          Forgot Password?
        </p>

        <p className="signup-text">
          Don't have an account? <Link to="/signup">Signup</Link>
        </p>
      </div>

      {showModal && <ForgotPasswordModal closeModal={() => setShowModal(false)} />}
    </div>
  );
}

export default Login;
