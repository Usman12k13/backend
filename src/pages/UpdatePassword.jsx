import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import '../CSS/Login.css';
import "../CSS/UpdatePassword.css"
const UpdatePassword = () => {
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const user = searchParams.get('user');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!newPassword || !confirmPassword) return toast.error("❌ Fill both fields");
    if (newPassword !== confirmPassword) return toast.error("❌ Passwords do not match");

    try {
      await axios.post('http://localhost:3001/api/auth/reset-password', { user, newPassword });
      toast.success("✅ Password updated! Redirecting to login...");
      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      toast.error(err.response?.data?.error || "❌ Something went wrong");
    }
  };

  return (
    <div className="login-container">
      <ToastContainer position="top-center" autoClose={2000} />
      <div className="login-card">
        <h3 className="login-title">Reset Password</h3>
        <form onSubmit={handleSubmit} className="login-form">
          <label>New Password</label>
          <input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} required />
          <label>Confirm Password</label>
          <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required />
          <button type="submit" className="btn-login">Update Password</button>
        </form>
      </div>
    </div>
  );
};

export default UpdatePassword;
