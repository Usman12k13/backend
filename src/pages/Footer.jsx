import React from 'react';
import {
  FaLinkedin, FaGithub, FaEnvelope, FaPhone,
  FaFacebook, FaWhatsapp, FaInstagram, FaSnapchat
} from 'react-icons/fa';
import { Link } from 'react-router-dom';
import '../CSS/Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        {/* Social Links */}
        <div className="footer-social">
          <a href="mailto:usmanjamil12k13@gmail.com" target="_blank" rel="noreferrer"><FaEnvelope /></a>
          <a href="tel:+923254950757"><FaPhone /></a>
          <a href="https://www.linkedin.com/in/usmanjamil12k4/" target="_blank" rel="noreferrer"><FaLinkedin /></a>
          <a href="https://github.com/Usman12k13" target="_blank" rel="noreferrer"><FaGithub /></a>
          <a href="https://www.facebook.com/usami.s.here" target="_blank" rel="noreferrer"><FaFacebook /></a>
          <a href="https://wa.me/923254950757?text=Hello%20Usman!" target="_blank" rel="noreferrer"><FaWhatsapp /></a>
          <a href="https://www.instagram.com/heartyboy_1" target="_blank" rel="noreferrer"><FaInstagram /></a>
          <a href="https://www.snapchat.com/add/sherryxoxo2025" target="_blank" rel="noreferrer"><FaSnapchat /></a>
        </div>

        {/* Footer Text */}
        <div className="footer-text">
          <p>
            Designed by <strong>M Usman Jamil</strong> | All rights reserved © {new Date().getFullYear()}
          </p>
          <p>
            <Link to="/contact">Get in Touch</Link> or message me on <a href="https://wa.me/923254950757?text=Hello%20Usman!" target="_blank" rel="noreferrer">WhatsApp</a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
