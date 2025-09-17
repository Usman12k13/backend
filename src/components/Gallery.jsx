import React from 'react';
import { Link } from 'react-router-dom';
import '../CSS/Gallery.css'; // Make sure this path is correct

// Import your local images
import webImg from '../assets/images/web-dev.jpeg';
import mobileImg from '../assets/images/Myproject.jpg';
import aiImg from '../assets/images/fullstack.jpg';
import coursesImg from '../assets/images/Courses.jpeg';
import ecommerceImg from '../assets/images/ecommerce.jpg';
import aboutImg from '../assets/images/AboutMe.jpg';
import domainImg from '../assets/images/DomainHosting.png';
import hostingImg from '../assets/images/hosting.png';

const galleryItems = [
  { id: 1, title: 'Web Design', image: webImg, link: '/projects/web' },
  { id: 2, title: 'Mobile App', image: mobileImg, link: '/projects/mobile' },
  { id: 3, title: 'AI Platform', image: aiImg, link: '/projects/ai' },
  { id: 4, title: 'Freelancing Courses', image: coursesImg, link: '/courses' },
  { id: 5, title: 'E-Commerce', image: ecommerceImg, link: '/projects/shop' },
  { id: 6, title: 'About', image: aboutImg, link: '/about-us' },
  { id: 7, title: 'Domain', image: domainImg, link: '/domain' },
  { id: 8, title: 'Hosting', image: hostingImg, link: '/hosting' },
];

export default function Gallery() {
  return (
    <div className="gallery-section">
      <h2 className="gallery-heading fade-in-heading">My Projects</h2>
      <div className="gallery-container">
        {galleryItems.map((item, index) => (
          <Link
            to={item.link}
            key={item.id}
            className="gallery-item fade-in-item"
            style={{ animationDelay: `${1 + index * 0.5}s` }} // Staggered delay
          >
            <img src={item.image} alt={item.title} />
            <div className="overlay">
              <span>{item.title}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
