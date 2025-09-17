import React, { useEffect, useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import '../CSS/SettingsPage.css';

export default function SettingsPage() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState('account');
  const [theme, setTheme] = useState('light');
  const [notificationsOn, setNotificationsOn] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem('user'));
    if (storedUser) setUser(storedUser);
    else navigate('/login');
    const storedTheme = localStorage.getItem('theme') || 'light';
    const storedNotif = JSON.parse(localStorage.getItem('notificationsOn')) ?? true;
    setTheme(storedTheme);
    setNotificationsOn(storedNotif);
  }, [navigate]);

  const handleThemeToggle = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
  };

  const handleNotificationsToggle = () => {
    setNotificationsOn(!notificationsOn);
    localStorage.setItem('notificationsOn', !notificationsOn);
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  const handleDeleteAccount = () => {
    if (window.confirm('Delete your account? This is permanent.')) {
      localStorage.removeItem('user');
      // Placeholder: call backend API delete
      navigate('/signup');
    }
  };

  if (!user) return <Navigate to="/login" replace />;

  // Search filter demonstration (not real search)
  const showTab = (tabKey) =>
    tabKey.includes(searchTerm.toLowerCase()) || !searchTerm;

  return (
    <div className="settings-page">
      <h1>Settings</h1>

      <input
        type="text"
        placeholder="Search settings..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="settings-search"
        aria-label="Search settings"
      />

      <nav className="settings-nav">
        {['account', 'security', 'preferences', 'integrations', 'danger'].map((tab) =>
          showTab(tab) ? (
            <button
              key={tab}
              className={activeTab === tab ? 'active' : ''}
              onClick={() => setActiveTab(tab)}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ) : null
        )}
      </nav>

      <div className="settings-content">
        {activeTab === 'account' && (
          <section>
            <h2>Profile</h2>
            <div className="profile-info">
              {user.picture && (
                <img src={user.picture} alt="Your avatar" className="avatar" />
              )}
              <p><strong>Name:</strong> {user.name}</p>
              <p><strong>Email:</strong> {user.email}</p>
              <button onClick={() => navigate('/profile/edit')} className="btn-secondary">
                Edit Profile
              </button>
            </div>
          </section>
        )}
        {activeTab === 'security' && (
          <section>
            <h2>Security</h2>
            <button onClick={() => navigate('/account/change-password')} className="btn-secondary">
              Change Password
            </button>
          </section>
        )}
        {activeTab === 'preferences' && (
          <section>
            <h2>Preferences</h2>
            <label className="toggle-row">
              <span>Dark Mode</span>
              <button className="toggle-btn" onClick={handleThemeToggle}>
                {theme === 'light' ? 'Off' : 'On'}
              </button>
            </label>
            <label className="toggle-row">
              <span>Email Notifications</span>
              <button className="toggle-btn" onClick={handleNotificationsToggle}>
                {notificationsOn ? 'Enabled' : 'Disabled'}
              </button>
            </label>
          </section>
        )}
        {activeTab === 'integrations' && (
          <section>
            <h2>Integrations</h2>
            <button onClick={() => navigate('/settings/integrations')} className="btn-secondary">
              Manage Integrations
            </button>
          </section>
        )}
        {activeTab === 'danger' && (
          <section className="danger-zone">
            <h2>Danger Zone</h2>
            <button onClick={handleLogout} className="btn-warning">
              Logout
            </button>
            <button onClick={handleDeleteAccount} className="btn-danger">
              Delete Account
            </button>
          </section>
        )}
      </div>
    </div>
  );
}
