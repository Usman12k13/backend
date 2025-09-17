import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import '../CSS/Login.css';
import "../CSS/ForgotPasswordModal.css"
const ForgotPasswordModal = ({ closeModal }) => {
  const [step, setStep] = useState(1); // 1 = verify, 2 = reset
  const [identifier, setIdentifier] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const navigate = useNavigate();

  // Step 1: Verify user
  const handleVerify = async (e) => {
    e.preventDefault();
    if (!identifier) return toast.error("❌ Please enter your email");

    try {
      const res = await axios.post('http://localhost:3001/api/auth/forgot-password', { email: identifier });
      if (res.data.message) {
        toast.success('✅ User verified! Enter your new password.');
        setStep(2);
      }
    } catch (err) {
      toast.error(err.response?.data?.error || "❌ User not found");
    }
  };

  // Step 2: Reset password
  const handleReset = async (e) => {
    e.preventDefault();
    if (!newPassword) return toast.error("❌ Please enter a new password");

    try {
      const res = await axios.post('http://localhost:3001/api/auth/reset-password', {
        email: identifier,
        newPassword
      });
      if (res.data.message) {
        toast.success('✅ Password reset successfully! Redirecting to login...');
        setTimeout(() => {
          closeModal();
          navigate('/login');
        }, 2000);
      }
    } catch (err) {
      toast.error(err.response?.data?.error || "❌ Unable to reset password");
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-card">
        {step === 1 ? (
          <>
            <h4>Forgot Password</h4>
            <p>Enter your email to verify your account</p>
            <form onSubmit={handleVerify}>
              <input
                type="email"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder="Email Address"
                required
              />
              <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                <button type="submit" className="btn-login">Verify</button>
                <button type="button" onClick={closeModal} className="btn-login" style={{ background: '#ccc', color: '#333' }}>Cancel</button>
              </div>
            </form>
          </>
        ) : (
          <>
            <h4>Reset Password</h4>
            <p>Enter your new password</p>
            <form onSubmit={handleReset}>
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="New Password"
                required
              />
              <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                <button type="submit" className="btn-login">Reset</button>
                <button type="button" onClick={closeModal} className="btn-login" style={{ background: '#ccc', color: '#333' }}>Cancel</button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default ForgotPasswordModal;
