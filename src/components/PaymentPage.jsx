import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { courses } from "../Js/CourseData.js"; 
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "../CSS/PaymentPage.css";
import JazzcashLogo from "../assets/Images/jazzcash.png";

const PaymentPage = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const [timer, setTimer] = useState(300); // 5 minutes in seconds
  const [countdownActive, setCountdownActive] = useState(false);

  const course = courses.find(c => c.id === parseInt(courseId));
  if (!course) {
    return <p style={{ color: "white", textAlign: "center" }}>Course not found!</p>;
  }

  // ✅ Toast Content for Successful Enrollment
  const ToastContent = () => (
    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
      <img
        src={course.image}
        alt={course.title}
        style={{ width: "60px", height: "40px", objectFit: "cover", borderRadius: "6px", flexShrink: 0 }}
      />
      <div>
        <strong>Enrolled!</strong>
        <div>Successfully enrolled in <em>{course.title}</em> 🎉</div>
        <small style={{ fontStyle: "italic", opacity: 0.8 }}>Click here to view your courses</small>
      </div>
    </div>
  );

  // ✅ Handle "I Have Paid" Click
  const handlePaidClick = () => {
    toast.error("❌ You didn't pay!", {
      position: "top-right",
      autoClose: 3000,
    });

    // Start 5-minute countdown
    setCountdownActive(true);
  };

  // ✅ Handle "I'll Pay Later" Click
  const handlePayLater = () => {
    const enrolledCourses = JSON.parse(localStorage.getItem("enrolledCourses")) || [];
    const isAlreadyEnrolled = enrolledCourses.some(c => c.id === course.id);
    if (!isAlreadyEnrolled) {
      enrolledCourses.push(course);
      localStorage.setItem("enrolledCourses", JSON.stringify(enrolledCourses));
    }

    toast.success(<ToastContent />, {
      position: "top-right",
      autoClose: 3500,
      onClick: () => navigate("/dashboard/courses"),
    });

    setTimeout(() => navigate("/dashboard/courses"), 2000);
  };

  // ✅ Countdown Timer Logic
  useEffect(() => {
    let interval;
    if (countdownActive && timer > 0) {
      interval = setInterval(() => {
        setTimer(prev => prev - 1);
      }, 1000);
    } else if (countdownActive && timer === 0) {
      // Time's up → Navigate to courses
      const enrolledCourses = JSON.parse(localStorage.getItem("enrolledCourses")) || [];
      if (!enrolledCourses.some(c => c.id === course.id)) {
        enrolledCourses.push(course);
        localStorage.setItem("enrolledCourses", JSON.stringify(enrolledCourses));
      }
      navigate("/dashboard/courses");
    }

    return () => clearInterval(interval);
  }, [countdownActive, timer, navigate, course.id]);

  // Format timer as mm:ss
  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, "0");
    const s = (seconds % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  return (
    <div className="payment-page">
      <Link to="/Dashboard/LoginCoursePage" className="back-btn">← Back</Link>
      <h2 className="heading-bg-gradient">Payment Details</h2>

      <div className="payment-card">
        <img src={JazzcashLogo} alt="JazzCash" className="jazzcash-logo" />
        <h3>Pay with JazzCash</h3>

        <div className="payment-info">
          <p><strong>Account Number:</strong> 0325-4950757</p>
          <p><strong>Account Name:</strong> M Usman Jamil</p>
          <p><strong>Method:</strong> JazzCash Wallet</p>
        </div>

        <div className="payment-instructions">
          <h4>📌 Steps to Complete Payment:</h4>
          <ol>
            <li>Open your JazzCash App or dial *786#.</li>
            <li>Select <strong>Send Money</strong>.</li>
            <li>Enter the account number <strong>0325-4950757</strong>.</li>
            <li>Enter the course amount shown on previous page.</li>
            <li>Confirm the transfer with your PIN.</li>
          </ol>
        </div>

        <div className="payment-actions">
          <button 
            className="confirm-payment-btn"
            onClick={handlePaidClick}
          >
            ✅ I Have Paid - Confirm Enrollment
          </button>

          <button 
            className="pay-later-btn"
            onClick={handlePayLater}
          >
            ⏳ I'll Pay Later - Enroll Anyway
          </button>
        </div>

        {/* ✅ Loader / Countdown Display */}
        {countdownActive && (
          <div className="payment-timer" style={{ marginTop: "20px", fontWeight: "bold", color: "yellow" }}>
            Payment not confirmed. Auto-enroll in: {formatTime(timer)}
          </div>
        )}
      </div>

      <ToastContainer />
    </div>
  );
};

export default PaymentPage;
