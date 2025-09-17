import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../CSS/AboutUs.css';
import usmanImage from '../assets/Images/About.jpg'; // ✅ Local image import
import { Lens } from '../components/Lens'; // ✅ Import Lens component

export default function AboutUs() {
  const fullText =
    "I  am Usman Jamil, a dedicated and multi-disciplinary professional with over 4 years of experience in full-stack web development, education, and personal fitness coaching. I’m passionate about building impactful digital solutions, sharing knowledge, and helping others reach their goals—whether in tech or training.";

  const [text, setText] = useState('');

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setText((prev) => prev + fullText.charAt(index));
      index++;
      if (index === fullText.length) clearInterval(interval);
    }, 25); // 25ms per character
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="about-section">
      <div className="about-container">

        {/* -------- Section 1: About + Image inside card -------- */}
        <div className="about-intro-card">
          <div className="about-intro">
            <div className="about-image">
              {/* ✅ Lens Wrapped Image */}
              <Lens
                zoomFactor={1.5}
                lensSize={170}
                maskShape="circle"
                blurEdge={true}
                borderRadius="lg"
                shadowIntensity="medium"
                animationDuration={0.3}
                animationEasing="easeOut"
                className="w-full h-full flex items-center justify-center"
              >
                <img
                  src={usmanImage}
                  alt="Usman Jamil"
                  className="about-img"
                />
              </Lens>
            </div>

            <div className="about-text">
              <h1 className="about-heading">About Me</h1>
              <p className="about-summary">{text}</p>
            </div>
          </div>
        </div>

        {/* -------- Section 2: Cards -------- */}
        <div className="about-cards">
          <div className="card">
            <h2>👨‍💻 Full-Stack Web Developer</h2>
            <ul>
              <li>Proficient in ReactJS, PHP (Laravel), WordPress & SwiftUI</li>
              <li>Expert in building scalable, custom web & mobile applications</li>
              <li>Strong foundation in OOP (C++, TypeScript)</li>
              <li>Database design & optimization (MySQL)</li>
            </ul>
          </div>

          <div className="card">
            <h2>📱 React Native App Developer</h2>
            <ul>
              <li>Building cross-platform mobile apps using React Native</li>
              <li>Integration with APIs, Firebase, and third-party libraries</li>
              <li>Clean UI/UX using NativeBase, React Navigation & custom components</li>
              <li>Focus on performance, responsiveness & native-like experience</li>
            </ul>
          </div>

          <div className="card">
            <h2>📚 Educator & Mentor</h2>
            <ul>
              <li>2+ years of teaching experience</li>
              <li>Specialized in Computer Science (Grades 7–12)</li>
              <li>Skilled in curriculum development & interactive teaching</li>
              <li>Empowering students with real-world tech knowledge</li>
            </ul>
          </div>

          <div className="card">
            <h2>💪 Certified Fitness Coach</h2>
            <ul>
              <li>Custom training & nutrition plans</li>
              <li>Experience coaching diverse age groups</li>
              <li>Focus on sustainable fitness & well-being</li>
            </ul>
          </div>

          <div className="card">
            <h2>🎓 Education & Certifications</h2>
            <ul>
              <li>
                <strong>Bachelor of Science in Computer Science (BSCS)</strong> – The
                University of Lahore (Ongoing)
              </li>
              <li>
                <strong>Hafiz-e-Quran</strong> (2014–2018)
              </li>
            </ul>
          </div>
        </div>

        <Link to="/contact" className="contact-link">
          Let’s Connect →
        </Link>
      </div>
    </div>
  );
}
