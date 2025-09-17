import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom"; 
import { FaFileAlt, FaDatabase, FaCode, FaServer, FaMobileAlt } from "react-icons/fa";
import { format, addDays } from "date-fns";

import "../CSS/Assignments.css";

// Professional list of topics
const TOPICS = [
  { key: "react-advanced", title: "React — Advanced Patterns", icon: <FaFileAlt />, level: "Advanced" },
  { key: "html", title: "HTML5 — Semantic & Accessibility", icon: <FaCode />, level: "Beginner" },
  { key: "php", title: "PHP — Server-side Fundamentals", icon: <FaServer />, level: "Intermediate" },
  { key: "jquery", title: "jQuery — DOM & UX Enhancements", icon: <FaCode />, level: "Intermediate" },
  { key: "mysql", title: "MySQL — Relational Databases", icon: <FaDatabase />, level: "Intermediate" },
  { key: "nodejs", title: "Node.js — Event-driven Servers", icon: <FaServer />, level: "Advanced" },
  { key: "express", title: "Express.js — API Design", icon: <FaServer />, level: "Advanced" },
  { key: "mongoose", title: "Mongoose — ODM for MongoDB", icon: <FaDatabase />, level: "Advanced" },
  { key: "mongodb", title: "MongoDB — NoSQL Databases", icon: <FaDatabase />, level: "Intermediate" },
  { key: "cpp", title: "C++ — Systems & OOP", icon: <FaCode />, level: "Advanced" },
  { key: "oop", title: "Object Oriented Programming (OOP)", icon: <FaCode />, level: "Intermediate" },
  { key: "assembly", title: "Computer & Assembly Language", icon: <FaCode />, level: "Advanced" },
  { key: "bootstrap", title: "Bootstrap — Responsive UI", icon: <FaCode />, level: "Beginner" },
  { key: "vanilla-js", title: "Vanilla JavaScript — Core Concepts", icon: <FaCode />, level: "Beginner" },
  { key: "react-native", title: "React Native — Mobile Apps", icon: <FaMobileAlt />, level: "Advanced" },
];

// Generate assignments with dynamic due dates
const generateAssignments = () => {
  const today = new Date();
  return TOPICS.map((t, i) => {
    const offset = 3 + i * 2;
    const dueDate = format(addDays(today, offset), "yyyy-MM-dd");
    const progress = Math.min(100, Math.max(0, Math.round(((i + 1) * 13) % 101)));
    return {
      id: t.key,
      title: t.title,
      dueDate,
      status: progress >= 100 ? "Completed" : "Pending",
      level: t.level,
      icon: t.icon,
      progress,
    };
  });
};

const Assignments = () => {
  const [assignments, setAssignments] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    setAssignments(generateAssignments());
  }, []);

  const today = new Date();

  const computeStatus = (assignment) => {
    const due = new Date(assignment.dueDate + "T23:59:59");
    if (assignment.progress >= 100) return "Completed";
    if (due < today) return "Overdue";
    return "Pending";
  };

  const statusClass = (status) => {
    switch (status) {
      case "Completed": return "status-badge completed";
      case "Overdue": return "status-badge overdue";
      default: return "status-badge pending";
    }
  };

  return (
    <div className="assignments-container">
      <header style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 20, marginBottom: 24 }}>
        <h2 className="assignments-title">📚 Professional Assignments & Topics</h2>
        <div style={{ color: "#9ca3af", fontSize: 14 }}>
          <div>Updated: {format(today, "dd MMM yyyy")}</div>
        </div>
      </header>

      <div className="assignments-list">
        {assignments.map((a) => {
          const currentStatus = computeStatus(a);
          return (
            <article key={a.id} className="assignment-card" aria-labelledby={`assn-${a.id}`}>
              <div className="assignment-header">
                <div className="assignment-icon" aria-hidden>{a.icon}</div>

                <div style={{ flex: 1 }}>
                  <h3 id={`assn-${a.id}`} className="assignment-name">{a.title}</h3>
                  <p className="assignment-meta">
                    <span className="assignment-date">Due: {format(new Date(a.dueDate), "dd MMM yyyy")}</span>
                    <span className="assignment-level"> • {a.level}</span>
                  </p>

                  <div className="progress-wrap" aria-hidden style={{ marginTop: 10 }}>
                    <div className="progress-bar">
                      <div className="progress-filled" style={{ width: `${a.progress}%` }} />
                    </div>
                    <div className="progress-text">{a.progress}%</div>
                  </div>
                </div>
              </div>

              <div className="assignment-footer">
                <span className={statusClass(currentStatus)}>{currentStatus}</span>
                <div style={{ display: "flex", gap: 10 }}>
                  <button
                    className="details-btn"
                    onClick={() => navigate(`/Dashboard/LoginCoursePage`)} // ✅ Navigate to CoursesPage without ID
                  >
                    View Details
                  </button>
                  <button
                    className="secondary-btn"
                    onClick={() => setAssignments(prev =>
                      prev.map(p => (p.id === a.id ? { ...p, progress: 100 } : p))
                    )}
                    title="Mark complete"
                  >
                    Mark Complete
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};

export default Assignments;
