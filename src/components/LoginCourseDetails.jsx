import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { courses } from '../Js/CourseData.js';
import '../CSS/CourseSection.css';

const LoginCourseDetails = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const course = courses.find(c => c.id === parseInt(courseId));

  if (!course)
    return <p style={{ color: 'white', textAlign: 'center' }}>Course not found!</p>;

  const handleEnroll = () => {
    // Save selected course to localStorage
    localStorage.setItem('enrolledCourse', JSON.stringify(course));
    // Navigate to checkout
    navigate(`/checkout/${course.id}`);
  };

  return (
    <div className="course-detail">
      <Link to="/Dashboard/LoginCoursePage" className="back-btn">← Back to Courses</Link>
      <h2 className="heading-bg-gradient">{course.title}</h2>
      <img src={course.image} alt={course.title} className="course-image" />
      <p><strong>Duration:</strong> {course.duration}</p>
      <p><strong>Price:</strong> Rs. {course.price}</p>
      <div
        className="course-full-details"
        dangerouslySetInnerHTML={{ __html: course.fullDetails }}
      />
      <button className="enroll-button" onClick={handleEnroll}>Enroll Now</button>
    </div>
  );
};

export default LoginCourseDetails;
