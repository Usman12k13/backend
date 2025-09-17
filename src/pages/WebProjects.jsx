import React, { useState } from "react";
import ModelViewer from "../components/ModelViewer"; // ✅ Ensure path is correct
import AnimatedNotification from "../components/AnimatedNotification"; // Import notification component
import "../CSS/WebProjects.css";

const WebProjects = () => {
  const [loading, setLoading] = useState(true);

  // Replace with your actual project links
  const githubLink = "https://github.com/Usman12k13";
  const liveDemoLink = "https://your-live-demo.com";
  const modelDownloadLink = "https://model-url.glb";

  return (
    <div className="webprojects-page">
    

      <div className="webprojects-container">
        {/* Header */}
        <div className="webprojects-header">
          <div>
            <h1>My Web Projects</h1>
            <div className="webprojects-sub">
              Explore interactive 3D models and product prototypes
            </div>
          </div>
          <div className="webprojects-links">
            <a
              className="btn-primary"
              href={githubLink}
              target="_blank"
              rel="noreferrer"
            >
              🌐 GitHub
            </a>
            <a
              className="btn-secondary"
              href={liveDemoLink}
              target="_blank"
              rel="noreferrer"
            >
              🚀 Live Demo
            </a>
          </div>
        </div>

        {/* Model Card */}
        <div className="model-card">
          <div className="card-top">
            <div className="title">
              <div className="name">Product Prototype</div>
              <div className="meta">GLB • Studio Environment</div>
            </div>

            {/* Overlay Buttons */}
            <div className="model-overlay">
              <button
                className="btn secondary"
                onClick={() => window.location.reload()}
              >
                ⟳ Reset
              </button>
              <button
                className="btn"
                onClick={() => alert("Fullscreen feature coming soon!")}
              >
                ⛶ Fullscreen
              </button>
            </div>
          </div>

          {/* Model Viewer */}
          <div className="model-canvas">
            {loading && <div className="model-loader">Loading 3D Model…</div>}
            <ModelViewer
              url={modelDownloadLink} // 🔗 Replace with your real .glb/.gltf/.fbx/.obj
              autoRotate={true}
              autoRotateSpeed={0.5}
              enableManualZoom={true}
              enableManualRotation={true}
              environmentPreset="studio"
              onModelLoaded={() => setLoading(false)}
            />
          </div>

          {/* Actions under viewer */}
          <div className="model-actions">
            <div className="left">
              💡 Drag to rotate — scroll to zoom
            </div>
            <div className="right">
              <a className="btn-ghost" href={modelDownloadLink} download>
                ⬇ Download
              </a>
              <a
                className="btn-primary"
                href={modelDownloadLink}
                target="_blank"
                rel="noreferrer"
              >
                Open in Tab
              </a>
            </div>
          </div>
        </div>
      </div>

        {/* Notification Center */}
      <AnimatedNotification
        position="top-right"
        autoGenerate={true}
        autoInterval={3000}
        maxNotifications={3}
        width={120}
        variant="glass"
        allowDismiss={true}
        showAvatars={true}
        showTimestamps={true}
      />
    </div>
  );
};

export default WebProjects;
