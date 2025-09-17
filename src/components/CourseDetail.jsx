// src/components/CourseDetail.jsx
import React from "react";
import { useParams, Link } from "react-router-dom";
import { courses } from "../data/courses.js";


const CourseDetail = () => {
  const { courseId } = useParams();
  const course = courses.find((c) => c.id === parseInt(courseId));

  if (!course) return <p style={{ color: "white", textAlign: "center" }}>Course not found!</p>;

  return (
    <div className="course-detail">
      <h2>{course.title}</h2>
      <img src={course.image} alt={course.title} />
      <p><strong>Duration:</strong> {course.duration}</p>
      <p><strong>Price:</strong> Rs. {course.price}</p>
      <p>{course.details}</p>

      <div className="enroll-actions">
        <Link to="/signup" className="enroll-btn">Sign Up to Enroll</Link>
        <Link to="/login" className="enroll-btn outline">Already have an Account?</Link>
      </div>

      <div className="back-btn-container">
        <Link to="/courses" className="back-btn">← Back to Courses</Link>
      </div>
    </div>
  );
};

export default CourseDetail;
