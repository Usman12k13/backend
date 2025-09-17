import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import '../CSS/CoursesPage.css';

const CoursesPage = () => {
  const [enrolledCourses, setEnrolledCourses] = useState([]);

  useEffect(() => {
    const storedCourses = JSON.parse(localStorage.getItem('enrolledCourses')) || [];
    setEnrolledCourses(storedCourses);
  }, []);

  const handleRemove = (idToRemove) => {
    const updatedCourses = enrolledCourses.filter(course => course.id !== idToRemove);
    localStorage.setItem('enrolledCourses', JSON.stringify(updatedCourses));
    setEnrolledCourses(updatedCourses);
  };

  if (enrolledCourses.length === 0) {
    return (
      <div className="courses-page">
        <h2>You have not enrolled in any courses yet.</h2>
        <Link to="/Dashboard/LoginCoursePage" className="back-btn">Browse Courses</Link>
      </div>
    );
  }

  return (
    <div className="courses-page">
      <h2>Your Enrolled Courses</h2>
      <div className="enrolled-courses-list">
        {enrolledCourses.map(course => (
          <div key={course.id} className="enrolled-course-card">
            <img src={course.image} alt={course.title} className="enrolled-course-image" />
            <div className="enrolled-course-info">
              <h3>{course.title}</h3>
              <p><strong>Duration:</strong> {course.duration}</p>
              <p><strong>Price:</strong> Rs. {course.price}</p>
              <div style={{ display: 'flex', gap: '10px', marginTop: '8px' }}>
                <Link to={`/Dashboard/LoginCoursePage/${course.id}`} className="details-btn">
                  View Details
                </Link>
                <button
                  className="remove-btn"
                  onClick={() => handleRemove(course.id)}
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CoursesPage;
