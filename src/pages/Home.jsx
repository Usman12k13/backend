import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import ParticleOrbitEffect from "../components/ParticleOribitEffect"; 
import SpinningCube from "../components/SpinningCube";
import Gallery from "../components/Gallery";
import CoursesSection from "../components/CourseSection";
import Globe from "../components/Globe";
import Skills from "../components/Skills";
import { CountUp } from "../components/CountUp"; 
import ModelViewer from "../components/ModelViewer"; // ✅ Import your ModelViewer component
import "../CSS/Home.css";

export default function Home() {
  const fullText = "Welcome to Usman Jamil";
  const [typedText, setTypedText] = useState("");
  const [visibleSections, setVisibleSections] = useState({});
  const [loading, setLoading] = useState(true); // ✅ For model loading state
  const navigate = useNavigate();

  useEffect(() => {
    let index = 0;
    const typingInterval = setInterval(() => {
      if (index < fullText.length) {
        setTypedText(fullText.slice(0, index + 1));
        index++;
      } else {
        clearInterval(typingInterval);

        const delays = [
          ["button", 400],
          ["cube", 1000],
          ["gallery", 2200],
          ["courses", 3200],
          ["skills", 4200],
          ["testimonials", 5200],
          ["stats", 6200],
          ["model", 7000], // ✅ Show model before skills
        ];

        delays.forEach(([key, delay]) =>
          setTimeout(() => setVisibleSections((prev) => ({ ...prev, [key]: true })), delay)
        );
      }
    }, 80);

    return () => clearInterval(typingInterval);
  }, []);

  const handleExploreClick = () => navigate("/gallery");

  // 🔗 Replace with your real model link (.glb, .gltf, .fbx, .obj)
  const modelDownloadLink =
    "https://modelviewer.dev/shared-assets/models/Astronaut.glb";

  return (
    <div className="home-page" style={{ position: "relative", overflow: "hidden" }}>
      
      {/* Fullscreen Particle Overlay */}
      <ParticleOrbitEffect
        particleCount={50}
        radius={100}
        particleSpeed={0.03}
        radiusScale={1.8}
        intensity={1.2}
        fadeOpacity={0.05}
        colorRange={[180, 360]}
        followMouse={true}
        particleSize={3}
        className="particle-orbit-overlay"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          zIndex: 0,
          pointerEvents: "none",
        }}
      />

      {/* Intro Section */}
      <div className="background-section" style={{ position: "relative", zIndex: 1 }}>
        <div className="background-overlay">
          <div className="content text-center">
            <h1 className="fade-in-text">{typedText}</h1>
            {typedText === fullText && (
              <p className="fade-in-text">
                We build modern websites, mobile apps, and AI-powered platforms that drive business growth and customer engagement.
              </p>
            )}
            {visibleSections.button && (
              <button className="fade-in-button" onClick={handleExploreClick}>
                Explore More
              </button>
            )}
          </div>

          {visibleSections.cube && (
            <div className="cube-container fade-in-cube">
              <SpinningCube />
            </div>
          )}
        </div>
      </div>

      {/* Other Sections */}
      {visibleSections.gallery && <Gallery />}
      {visibleSections.courses && <CoursesSection />}

      {visibleSections.testimonials && (
        <div className="testimonials-section fade-in-section">
          <h2 className="text-center">What Clients Say</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              <div className="testimonial">
                <p>"Usman built our website in record time, and the results were phenomenal!"</p>
                <h4>- Client A</h4>
              </div>
              <div className="testimonial">
                <p>"Highly professional, knowledgeable, and a pleasure to work with."</p>
                <h4>- Client B</h4>
              </div>
            </div>
            <div className="flex items-center justify-center rounded-2xl shadow-lg h-[24rem] lg:h-[28rem] animate-fadeInRight3D">
              <Globe />
            </div>
          </div>
        </div>
      )}

      {visibleSections.stats && (
        <div className="stats-section fade-in-section text-center py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="stat">
              <CountUp value={50} suffix="+" duration={2} />
              <p>Projects Completed</p>
            </div>
            <div className="stat">
              <CountUp value={4} suffix="+" duration={2} />
              <p>Years of Experience</p>
            </div>
            <div className="stat">
              <CountUp value={20} suffix="+" duration={2} />
              <p>Clients Served</p>
            </div>
          </div>
        </div>
      )}

      {/* ✅ Model Viewer Section before Skills */}
      {visibleSections.model && (
        <div className="model-viewer-section fade-in-section flex justify-center items-center py-12 px-4">
          {loading && <p className="loading-text">Loading 3D Model...</p>}
          <ModelViewer
            url={modelDownloadLink}
            autoRotate={true}
            autoRotateSpeed={0.5}
            enableManualZoom={true}
            enableManualRotation={true}
            environmentPreset="studio"
            onModelLoaded={() => setLoading(false)}
            style={{
              width: "100%",
              maxWidth: "600px",
              height: "400px",
            }}
          />
        </div>
      )}

      {visibleSections.skills && <Skills />}
    </div>
  );
}
