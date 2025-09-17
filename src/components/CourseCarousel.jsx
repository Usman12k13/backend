// src/components/CourseCarousel.jsx
import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { courses } from "../data/courses";
import "../CSS/CourseSection.css";

export default function CourseCarousel() {
  const navigate = useNavigate();
  const [active, setActive] = useState(0);
  const [hovering, setHovering] = useState(false);
  const autoRotateRef = useRef(null);

  useEffect(() => {
    if (!hovering) {
      autoRotateRef.current = setInterval(() => {
        setActive((prev) => (prev + 1) % courses.length);
      }, 4000);
    }
    return () => clearInterval(autoRotateRef.current);
  }, [hovering]);

  const handlePrev = () => setActive((prev) => (prev - 1 + courses.length) % courses.length);
  const handleNext = () => setActive((prev) => (prev + 1) % courses.length);

  const getCardClass = (index) => {
    if (index === active) return "active-card";
    if (index === (active + 1) % courses.length) return "right-card";
    if (index === (active - 1 + courses.length) % courses.length) return "left-card";
    return "hidden-card";
  };

  return (
    <section className="course-section">
      <h2 className="course-heading">Our Professional Courses</h2>
      <div
        className="carousel-wrapper"
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={() => setHovering(false)}
      >
        {courses.map((course, index) => (
          <div
            key={course.id}
            className={`carousel-card ${getCardClass(index)}`}
            onClick={() => navigate(`/courses/${course.id}`)}
            style={{ cursor: "pointer" }}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => { if (e.key === 'Enter') navigate(`/courses/${course.id}`); }}
          >
            <img src={course.image} alt={course.title} />
            <div className="overlay">
              <h3>{course.title}</h3>
              <p><strong>Duration:</strong> {course.duration}</p>
              <p><strong>Price:</strong> Rs. {course.price}</p>
              <p>{course.details}</p>
            </div>
          </div>
        ))}

        <button className="carousel-btn prev" onClick={(e)=>{ e.stopPropagation(); handlePrev(); }}>‹</button>
        <button className="carousel-btn next" onClick={(e)=>{ e.stopPropagation(); handleNext(); }}>›</button>

        <div className="indicators">
          {courses.map((_, idx) => (
            <button
              key={idx}
              className={`dot ${active === idx ? "active-dot" : ""}`}
              onClick={(e) => { e.stopPropagation(); setActive(idx); }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
