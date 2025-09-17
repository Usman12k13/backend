import React, { useEffect, useState, useCallback } from 'react';
import '../CSS/useraccount.css';
import { useNavigate } from 'react-router-dom';
import Cropper from 'react-easy-crop';
import getCroppedImg from '../helpers/cropImage';
import { deleteAccount, updatePassword } from '../api/authApi';
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const UserAccount = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('profile');
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('theme') === 'dark');
  const [user, setUser] = useState(null);

  const [imageSrc, setImageSrc] = useState(null);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);
  const [previewImage, setPreviewImage] = useState(localStorage.getItem('savedProfilePic'));
  const [customizing, setCustomizing] = useState(false);
  const [showContent, setShowContent] = useState(false);

  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const [notifications, setNotifications] = useState({
    email: true,
    system: false,
  });

  // 🌙 Dark / Light theme
  useEffect(() => {
    document.body.classList.toggle('dark-theme', darkMode);
    localStorage.setItem('theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  // 👤 Load user
  useEffect(() => {
    const storedUser = localStorage.getItem("loggedInUser");
    if (!storedUser) return navigate("/login");

    const parsedUser = JSON.parse(storedUser);
    const joined = new Date(parsedUser.createdAt || Date.now()).toLocaleString('en-US', {
      month: 'long',
      year: 'numeric',
    });

    setUser({ ...parsedUser, joined });
  }, [navigate]);

  // 📷 Crop logic
  const onCropComplete = useCallback((_, croppedPixels) => {
    setCroppedAreaPixels(croppedPixels);
  }, []);

  const showCroppedImage = useCallback(async () => {
    try {
      const croppedImage = await getCroppedImg(imageSrc, croppedAreaPixels);
      setPreviewImage(croppedImage);
      localStorage.setItem('savedProfilePic', croppedImage);
      setCustomizing(false);
      setImageSrc(null);

      await axios.post("http://localhost:3001/api/upload-profile-pic", {
        email: user.email,
        image: croppedImage,
      });

      toast.success("✅ Profile picture saved successfully!", { theme: darkMode ? "dark" : "light" });
    } catch (e) {
      console.error("Cropping/upload error:", e);
      toast.error("❌ Failed to save profile picture", { theme: darkMode ? "dark" : "light" });
    }
  }, [imageSrc, croppedAreaPixels, user, darkMode]);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = () => {
        setImageSrc(reader.result);
        setCustomizing(true);
      };
      reader.readAsDataURL(file);
    } else {
      toast.error("❌ Please select a valid image.", { theme: darkMode ? "dark" : "light" });
    }
  };

  const handleDeleteImage = async () => {
    localStorage.removeItem("savedProfilePic");
    setPreviewImage(null);
    setImageSrc(null);
    setCustomizing(false);

    try {
      await axios.post("http://localhost:3001/api/delete-profile-pic", { email: user.email });
      toast.info("🗑️ Profile picture deleted", { theme: darkMode ? "dark" : "light" });
    } catch (err) {
      console.error(err);
      toast.error("❌ Failed to delete profile picture", { theme: darkMode ? "dark" : "light" });
    }
  };

  // 🔑 Password
  const handlePasswordChange = (e) => {
    setPasswordData({ ...passwordData, [e.target.name]: e.target.value });
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    const { currentPassword, newPassword, confirmPassword } = passwordData;

    if (!currentPassword || !newPassword || !confirmPassword) {
      toast.error("❌ Fill in all fields", { theme: darkMode ? "dark" : "light" });
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.error("❌ Passwords do not match", { theme: darkMode ? "dark" : "light" });
      return;
    }

    try {
      const res = await updatePassword({
        email: user.email,
        currentPassword,
        newPassword,
      });

      toast.success("✅ " + res.data.message, { theme: darkMode ? "dark" : "light" });
      setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err) {
      toast.error("❌ " + (err.response?.data?.error || "Password update failed"), {
        theme: darkMode ? "dark" : "light",
      });
    }
  };

  // 🚪 Logout
  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");

    // 🔔 Notify Navbar (and others) about logout
    window.dispatchEvent(new Event("storage"));

    toast.success("👋 Logged out successfully!", {
      position: "top-right",
      autoClose: 2000,
      theme: darkMode ? "dark" : "light",
    });

    setTimeout(() => navigate("/login"), 2000);
  };

  // 🗑️ Delete account
  const handleDeleteAccount = async () => {
    if (window.confirm("⚠️ Are you sure you want to delete your account?")) {
      try {
        const res = await deleteAccount(user.email);

        if (res.data?.success) {
          localStorage.removeItem("loggedInUser");

          // 🔔 Notify Navbar on delete
          window.dispatchEvent(new Event("storage"));

          toast.success("🗑️ Account deleted successfully!", { theme: darkMode ? "dark" : "light" });
          setTimeout(() => navigate("/signup"), 2000);
        } else {
          toast.error("❌ " + (res.data?.error || "Delete failed"), { theme: darkMode ? "dark" : "light" });
        }
      } catch (err) {
        toast.error("❌ " + (err.response?.data?.error || "Delete failed"), { theme: darkMode ? "dark" : "light" });
      }
    }
  };

  if (!user) return null;

  return (
    <div className={`user-account ${darkMode ? 'dark' : ''}`}>
      <ToastContainer />

      {/* PROFILE PICTURE SECTION */}
      <div className="profile-top-right" style={{ display: 'flex', justifyContent: 'flex-end', cursor: 'pointer' }}>
        <div className="avatar" onClick={() => setShowContent(prev => !prev)}>
          {previewImage ? (
            <img src={previewImage} alt="avatar" className="avatar-image" />
          ) : (
            user.name.charAt(0)
          )}
        </div>
      </div>

      {/* COLLAPSIBLE ACCOUNT CONTENT */}
      {showContent && (
        <div className="account-content">
          <div className="account-header gradient-bg">
            <div>
              <h2>Welcome, {user.name}</h2>
              <p className="fade-in">Member since {user.joined}</p>
            </div>
            <button className="theme-toggle-btn" onClick={() => setDarkMode((prev) => !prev)}>
              {darkMode ? '🌞 Light Mode' : '🌙 Dark Mode'}
            </button>
          </div>

          <div className="tabs">
            {['profile', 'password', 'preferences', 'danger'].map(tab => (
              <button
                key={tab}
                className={activeTab === tab ? 'active' : ''}
                onClick={() => setActiveTab(tab)}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          {activeTab === 'profile' && (
            <div className="account-card">
              <h3>Profile Picture</h3>
              {imageSrc ? (
                <>
                  <div className="crop-container">
                    <Cropper
                      image={imageSrc}
                      crop={crop}
                      zoom={zoom}
                      aspect={1}
                      onCropChange={setCrop}
                      onZoomChange={setZoom}
                      onCropComplete={onCropComplete}
                    />
                  </div>
                  <div className="btn-group">
                    <button className="btn-submit" onClick={showCroppedImage}>✅ Save</button>
                    <button className="btn-delete" onClick={handleDeleteImage}>❌ Cancel</button>
                  </div>
                </>
              ) : (
                <div className="upload-wrapper">
                  <input type="file" accept="image/*" onChange={handleFileChange} />
                  <span>{previewImage ? '📷 Change Picture' : '📷 Upload Picture'}</span>
                </div>
              )}
              {previewImage && !customizing && (
                <button className="btn-delete" onClick={handleDeleteImage}>🗑️ Delete Profile Picture</button>
              )}
            </div>
          )}

          {activeTab === 'password' && (
            <div className="account-card">
              <h3>Change Password</h3>
              <form onSubmit={handlePasswordSubmit}>
                <input type="password" name="currentPassword" placeholder="Current Password" value={passwordData.currentPassword} onChange={handlePasswordChange} />
                <input type="password" name="newPassword" placeholder="New Password" value={passwordData.newPassword} onChange={handlePasswordChange} />
                <input type="password" name="confirmPassword" placeholder="Confirm New Password" value={passwordData.confirmPassword} onChange={handlePasswordChange} />
                <button type="submit" className="btn-submit">Update Password</button>
              </form>
            </div>
          )}

          {activeTab === 'preferences' && (
            <div className="account-card">
              <h3>Notification Preferences</h3>
              <label>
                <input type="checkbox" checked={notifications.email} onChange={() => setNotifications(p => ({ ...p, email: !p.email }))} />
                Email Notifications
              </label>
              <label>
                <input type="checkbox" checked={notifications.system} onChange={() => setNotifications(p => ({ ...p, system: !p.system }))} />
                System Alerts
              </label>
            </div>
          )}

          {activeTab === 'danger' && (
            <div className="account-card logout-section">
              <button onClick={handleLogout} className="btn-logout">🚪 Logout</button>
              <button onClick={handleDeleteAccount} className="btn-delete">🗑️ Delete Account</button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default UserAccount;
