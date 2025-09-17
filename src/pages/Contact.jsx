import React, { useState } from "react";
import {
  FaLinkedin,
  FaGithub,
  FaEnvelope,
  FaPhone,
  FaFacebook,
  FaWhatsapp,
  FaInstagram,
  FaSnapchat,
} from "react-icons/fa";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "../CSS/Contact.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Construct Gmail compose link
    const subject = encodeURIComponent(`Message from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );

    // Gmail-specific link
    const gmailLink = `https://mail.google.com/mail/?view=cm&fs=1&to=usmanjamil12k13@gmail.com&su=${subject}&body=${body}`;

    // Open Gmail in a new tab
    window.open(gmailLink, "_blank");

    // Show toast notification
    toast.success("Message opened in Gmail!", {
      position: "top-right",
      autoClose: 4000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
    });

    // Clear form
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section className="contact-section">
      {/* Animated SVG Gradient Heading */}
      <div className="contact-heading-container">
        <svg viewBox="0 0 800 100" width="100%" height="100">
          <defs>
            <linearGradient id="headingGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#4f46e5">
                <animate
                  attributeName="stop-color"
                  values="#4f46e5;#06b6d4;#facc15;#f43f5e;#4f46e5"
                  dur="8s"
                  repeatCount="indefinite"
                />
              </stop>
              <stop offset="50%" stopColor="#06b6d4">
                <animate
                  attributeName="stop-color"
                  values="#06b6d4;#facc15;#f43f5e;#4f46e5;#06b6d4"
                  dur="8s"
                  repeatCount="indefinite"
                />
              </stop>
              <stop offset="100%" stopColor="#facc15">
                <animate
                  attributeName="stop-color"
                  values="#facc15;#f43f5e;#4f46e5;#06b6d4;#facc15"
                  dur="8s"
                  repeatCount="indefinite"
                />
              </stop>
            </linearGradient>
          </defs>
          <text
            x="50%"
            y="50%"
            dominantBaseline="middle"
            textAnchor="middle"
            fontSize="60"
            fontWeight="bold"
            fill="url(#headingGrad)"
            className="svg-heading"
          >
            Get In Touch
          </text>
        </svg>
      </div>

      <div className="contact-container">
        {/* Left: Contact Info */}
        <div className="contact-info">
          <p>
            I’m open to professional opportunities and collaborations. Reach
            out through any of these platforms:
          </p>
          <ul className="social-list">
            <li>
              <FaEnvelope />{" "}
              <a
                href="https://mail.google.com/mail/?view=cm&to=usmanjamil12k13@gmail.com"
                target="_blank"
                rel="noreferrer"
              >
                usmanjamil12k13@gmail.com
              </a>
            </li>
            <li>
              <FaPhone /> <a href="tel:+923254950757">+92 3254950757</a>
            </li>
            <li>
              <FaLinkedin />{" "}
              <a
                href="https://www.linkedin.com/in/usmanjamil12k4/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>
            </li>
            <li>
              <FaGithub />{" "}
              <a
                href="https://github.com/Usman12k13"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
            </li>
            <li>
              <FaFacebook />{" "}
              <a
                href="https://www.facebook.com/usami.s.here?mibextid=wwXIfr&mibextid=wwXIfr"
                target="_blank"
                rel="noreferrer"
              >
                Facebook
              </a>
            </li>
            <li>
              <FaWhatsapp />{" "}
              <a
                href="https://wa.me/923254950757?text=Hello%20Usman!"
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp
              </a>
            </li>
            <li>
              <FaInstagram />{" "}
              <a
                href="https://www.instagram.com/heartyboy_1?igsh=MThsOTI5N2dkZ2gxbg%3D%3D&utm_source=qr"
                target="_blank"
                rel="noreferrer"
              >
                Instagram
              </a>
            </li>
            <li>
              <FaSnapchat />{" "}
              <a
                href="https://www.snapchat.com/add/sherryxoxo2025?share_id=M07F90pZQnq8LHznsQz0PA&locale=en_PK"
                target="_blank"
                rel="noreferrer"
              >
                Snapchat
              </a>
            </li>
          </ul>
        </div>

        {/* Right: Contact Form */}
        <form className="contact-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <textarea
            name="message"
            rows="5"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            required
          ></textarea>
          <button type="submit">Send Message</button>
        </form>
      </div>

      {/* Toast Container */}
      <ToastContainer />
    </section>
  );
};

export default Contact;
