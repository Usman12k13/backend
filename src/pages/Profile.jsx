import React from 'react';
import '../CSS/Profile.css'; // Create this CSS file for styling

const Profile = ({ user }) => {
  if (!user) return <p className="text-center mt-5">Please log in to view your profile.</p>;

  const joinedDate = new Date(user.createdAt || Date.now()).toLocaleString('en-US', {
    month: 'long',
    year: 'numeric',
  });

  const profilePic = localStorage.getItem('savedProfilePic') || null;

  return (
    <div className="profile-page container mt-5">
      <div className="profile-card shadow p-4 rounded">
        <div className="profile-header text-center mb-4">
          {profilePic ? (
            <img src={profilePic} alt="Profile" className="profile-image rounded-circle" />
          ) : (
            <div className="profile-placeholder rounded-circle">
              {user.name.charAt(0)}
            </div>
          )}
          <h2 className="mt-3">{user.name}</h2>
          <p className="text-muted">Member since {joinedDate}</p>
        </div>

        <div className="profile-details">
          <h4>Account Information</h4>
          <ul className="list-unstyled">
            <li><strong>Name:</strong> {user.name}</li>
            <li><strong>Email:</strong> {user.email}</li>
            {user.phone && <li><strong>Phone:</strong> {user.phone}</li>}
          </ul>
        </div>

        <div className="profile-actions mt-4 text-center">
          <button className="btn btn-primary me-2" onClick={() => alert('Edit profile not implemented yet')}>
            ✏️ Edit Profile
          </button>
          <button className="btn btn-danger" onClick={() => alert('Delete account not implemented yet')}>
            🗑️ Delete Account
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
