import { Link } from "react-router-dom";
import { FaBook, FaCheckCircle, FaSpinner, FaBell } from "react-icons/fa";

export default function DashboardHome() {
  // ✅ Get logged-in user from localStorage (same key as App.js)
  const user = JSON.parse(localStorage.getItem("loggedInUser"));

  return (
    <div className="dashboard-home">
      {/* Welcome Header */}
      <div className="dashboard-hero">
        <h2>
          Welcome back,{" "}
          <span className="user-name">
            {user?.name ? user.name.split(" ")[0] : "Learner"}!
          </span>
        </h2>
        <p>Here's a summary of your learning progress.</p>
      </div>

      {/* Stats Cards */}
      <section className="stats-section">
        <div className="stat-card">
          <FaBook className="stat-icon" />
          <h3>Total Courses</h3>
          <p>12</p>
        </div>
        <div className="stat-card">
          <FaCheckCircle className="stat-icon" />
          <h3>Completed</h3>
          <p>8</p>
        </div>
        <div className="stat-card">
          <FaSpinner className="stat-icon" />
          <h3>In Progress</h3>
          <p>4</p>
        </div>
      </section>

      {/* Progress Section */}
      <section className="progress-section">
        <h3>Course Progress</h3>
        <div className="progress-card">
          <h4>React Basics</h4>
          <div className="progress-bar">
            <div className="progress-filled" style={{ width: "80%" }}></div>
          </div>
          <p>80% Complete</p>
        </div>
        <div className="progress-card">
          <h4>Advanced JavaScript</h4>
          <div className="progress-bar">
            <div className="progress-filled" style={{ width: "40%" }}></div>
          </div>
          <p>40% Complete</p>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="quick-actions">
        <h3>Quick Actions</h3>
        <div className="actions-grid">
          <Link to="/dashboard/LoginCoursePage" className="btn btn-primary">
            Go to Courses
          </Link>
          <Link to="/dashboard/Assignments" className="btn-secondary">
            View Assignments
          </Link>
          <Link to="/dashboard/Notifications" className="btn-secondary">
            <FaBell /> Notifications
          </Link>
        </div>
      </section>

      {/* Recent Activity */}
      <section className="recent-activity">
        <h3>Recent Activity</h3>
        <ul>
          <li>
            <span className="activity-time">2 hours ago</span>
            Completed <strong>"React Basics"</strong> course
          </li>
          <li>
            <span className="activity-time">1 day ago</span>
            Enrolled in <strong>"Advanced JavaScript"</strong>
          </li>
          <li>
            <span className="activity-time">2 days ago</span>
            New notification: Assignment due in 3 days
          </li>
        </ul>
      </section>

      {/* Footer CTA */}
      <section className="dashboard-cta">
        <h3>Keep Learning!</h3>
        <p>Check your progress regularly to stay on track with your goals.</p>
        <Link to="/courses" className="btn-primary">
          Explore Courses
        </Link>
      </section>
    </div>
  );
}
