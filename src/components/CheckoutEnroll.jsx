import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { courses } from '../Js/CourseData.js';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import '../CSS/CheckoutEnroll.css';

const CheckoutEnroll = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();

  const course = courses.find(c => c.id === parseInt(courseId));

  if (!course) {
    return <p style={{ color: 'white', textAlign: 'center' }}>Course not found!</p>;
  }

  // Custom toast content component
  const ToastContent = () => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
      <img
        src={course.image}
        alt={course.title}
        style={{ width: '60px', height: '40px', objectFit: 'cover', borderRadius: '6px', flexShrink: 0 }}
      />
      <div>
        <strong>Enrolled!</strong>
        <div>Successfully enrolled in <em>{course.title}</em> 🎉</div>
        <small style={{ fontStyle: 'italic', opacity: 0.8 }}>Click here to view your courses</small>
      </div>
    </div>
  );

  const handleConfirmEnroll = () => {
    const enrolledCourses = JSON.parse(localStorage.getItem('enrolledCourses')) || [];
    const isAlreadyEnrolled = enrolledCourses.some(c => c.id === course.id);

    if (!isAlreadyEnrolled) {
      enrolledCourses.push(course);
      localStorage.setItem('enrolledCourses', JSON.stringify(enrolledCourses));
    }

    toast.success(<ToastContent />, {
      position: "top-right",
      autoClose: 3500,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      onClick: () => navigate('/dashboard/courses')
    });
  };

  return (
    <div className="checkout-enroll-page">
      <Link to="/Dashboard/LoginCoursePage" className="back-btn">← Back to Courses</Link>
      <h2 className="heading-bg-gradient">Checkout - {course.title}</h2>

      <div className="checkout-details-card">
        <img src={course.image} alt={course.title} className="checkout-course-image" />
        <div className="checkout-info">
          <p><strong>Course:</strong> {course.title}</p>
          <p><strong>Duration:</strong> {course.duration}</p>
          <p><strong>Price:</strong> Rs. {course.price}</p>
        </div>
      </div>

      {/* Instead of direct confirm, redirect to payment */}
      <button 
        className="confirm-enroll-button" 
        onClick={() => navigate(`/dashboard/payment/${course.id}`)}

      >
        Proceed to Payment
      </button>

      <ToastContainer />
    </div>
  );
};

export default CheckoutEnroll;
