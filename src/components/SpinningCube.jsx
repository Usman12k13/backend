import React from 'react';
import { Link } from 'react-router-dom';
import '../CSS/SpinningCube.css';

// Import your own images
import webImg from '../assets/images/Myproject.jpg';
import mobileImg from '../assets/images/Courses.jpeg';
import aiImg from '../assets/images/DomainHosting.png';
import aboutImg from '../assets/images/AboutMe.jpg';

export default function SpinningCube() {
  return (
    <div className="cube-scene">
      <div className="cube">
        <Link to="/gallery" className="cube-face cube-face-front">
          <img src={webImg} alt="Web" />
          <div className="cube-face-label">My Projects</div>
        </Link>

        <Link to="/courses" className="cube-face cube-face-back">
          <img src={mobileImg} alt="Mobile" />
          <div className="cube-face-label">Offer Courses</div>
        </Link>

        <Link to="/domain" className="cube-face cube-face-right">
          <img src={aiImg} alt="AI" />
          <div className="cube-face-label">Domain/Hosting</div>
        </Link>

        <Link to="/about-us" className="cube-face cube-face-left">
          <img src={aboutImg} alt="About" />
          <div className="cube-face-label">About</div>
        </Link>
      </div>
    </div>
  );
}
