import React, { useState, useEffect } from "react";
import { FaBell, FaInfoCircle, FaCheckCircle, FaExclamationTriangle } from "react-icons/fa";
import { formatDistanceToNow, subMinutes, subHours } from "date-fns";
import "../CSS/Notifications.css"
// Generate dynamic notifications
const generateNotifications = () => {
  const now = new Date();
  return [
    { id: 1, type: "info", message: "New assignment added: React Basics", time: subMinutes(now, 59) },
    { id: 2, type: "success", message: "You Have To completed JavaScript ES7 assignment", time: subHours(now, 2) },
    { id: 3, type: "warning", message: "CSS Flex & Grid assignment due soon", time: subHours(now, 5) },
    { id: 4, type: "info", message: "New course available: Node.js Backend", time: subHours(now, 8) },
    { id: 5, type: "success", message: "Payment not confirmed yet", time: subHours(now, 12) },
  ];
};

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    setNotifications(generateNotifications());
  }, []);

  const getIcon = (type) => {
    switch (type) {
      case "info":
        return <FaInfoCircle className="text-blue-400" />;
      case "success":
        return <FaCheckCircle className="text-green-400" />;
      case "warning":
        return <FaExclamationTriangle className="text-yellow-400" />;
      default:
        return <FaBell className="text-gray-400" />;
    }
  };

  const getBgColor = (type) => {
    switch (type) {
      case "info":
        return "bg-blue-900/60";
      case "success":
        return "bg-green-900/60";
      case "warning":
        return "bg-yellow-900/60";
      default:
        return "bg-gray-800";
    }
  };

  return (
    <div className="content">
      <h2 className="page-title text-3xl font-bold text-white mb-6">🔔 Notifications</h2>

      <div className="notifications-list grid gap-6">
        {notifications.map((notification) => (
          <div
            key={notification.id}
            className={`notification-card flex items-center justify-between p-5 rounded-xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-1 ${getBgColor(notification.type)}`}
          >
            <div className="flex items-center gap-4">
              <div className="notification-icon text-3xl animate-pulse">{getIcon(notification.type)}</div>
              <div>
                <p className="text-white font-medium text-lg">{notification.message}</p>
                <span className="text-gray-400 text-sm">
                  {formatDistanceToNow(new Date(notification.time), { addSuffix: true })}
                </span>
              </div>
            </div>

            <button className="view-btn px-4 py-1 bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-600 transition">
              View
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Notifications;
