"use client";

import React, { useState, useEffect, useRef } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import "../CSS/Dashboard.css";

// Utility function for conditional classes
const cn = (...classes) => classes.filter(Boolean).join(" ");

export default function DashboardLayout() {
  const location = useLocation();

  // Sidebar states
  const [isDesktop, setIsDesktop] = useState(
    typeof window !== "undefined" ? window.innerWidth > 1024 : true
  );
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const sidebarRef = useRef(null);

  // Hamburger overlay states
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const containerRef = useRef(null);

  // Responsive check
  useEffect(() => {
    const onResize = () => setIsDesktop(window.innerWidth > 1024);
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Auto-close sidebar on route change for mobile
  useEffect(() => {
    if (!isDesktop) setSidebarCollapsed(false);
    setSidebarOpen(false);
  }, [location.pathname, isDesktop]);

  // Prevent background scroll when sidebar is open
  useEffect(() => {
    document.body.style.overflow = sidebarOpen || menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [sidebarOpen, menuOpen]);

  // Close sidebar and menu on Escape key
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        setSidebarOpen(false);
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Manage inert/aria-hidden for accessibility
  useEffect(() => {
    if (!sidebarRef.current) return;
    if (isDesktop) {
      sidebarRef.current.removeAttribute("inert");
      sidebarRef.current.removeAttribute("aria-hidden");
    } else {
      if (sidebarOpen) {
        sidebarRef.current.removeAttribute("inert");
        sidebarRef.current.setAttribute("aria-hidden", "false");
      } else {
        sidebarRef.current.setAttribute("inert", "");
        sidebarRef.current.setAttribute("aria-hidden", "true");
        if (sidebarRef.current.contains(document.activeElement)) {
          document.activeElement.blur();
        }
      }
    }
  }, [sidebarOpen, isDesktop]);

  // Toggle sidebar
  const handleSidebarToggle = () => {
    if (isDesktop) setSidebarCollapsed((s) => !s);
    else setSidebarOpen((s) => !s);
  };

  // Toggle hamburger overlay menu
  const toggleMenu = () => setMenuOpen((s) => !s);

  // Handle overlay menu item click
  const handleMenuItemClick = (item) => {
    if (item.onClick) item.onClick();
    if (item.href && !item.onClick) window.location.href = item.href;
    setMenuOpen(false);
  };

  const sidebarClass = isDesktop
    ? `sidebar ${sidebarCollapsed ? "collapsed" : ""}`
    : `sidebar ${sidebarOpen ? "open" : ""}`;

  const mainClass = `main-content ${sidebarCollapsed ? "sidebar-collapsed" : ""}`;

  return (
    <div className={`dashboard-container ${sidebarOpen ? "overlay-active" : ""}`} ref={containerRef}>
      {/* Sidebar */}
      <aside ref={sidebarRef} className={sidebarClass}>
        <div className="sidebar-inner">
          {!isDesktop && (
            <button
              className="sidebar-close"
              aria-label="Close sidebar"
              onClick={() => setSidebarOpen(false)}
            >
              ×
            </button>
          )}

          <div className="sidebar-brand">
            <NavLink to="/dashboard" className="brand-link">
              <span className="brand-text">My Dashboard</span>
            </NavLink>
          </div>

          <nav className="sidebar-nav" role="navigation" aria-label="Dashboard navigation">
            {[
              { label: "Dashboard", href: "/dashboard", icon: "🏠" },
              { label: "Courses", href: "/dashboard/courses", icon: "📚" },
              { label: "Analytics", href: "/dashboard/analytics", icon: "📈" },
              { label: "Users", href: "/dashboard/users", icon: "👥" },
              { label: "Settings", href: "/dashboard/settings", icon: "⚙️" },
            ].map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                className={({ isActive }) => cn("sidebar-link", isActive && "active")}
              >
                <span className="nav-icon">{item.icon}</span>
                <span className="nav-label">{item.label}</span>
              </NavLink>
            ))}
          </nav>
        </div>
      </aside>

      {/* Backdrop overlay for mobile */}
      <div
        className={cn("backdrop", (sidebarOpen || menuOpen) && "show")}
        onClick={() => {
          setSidebarOpen(false);
          setMenuOpen(false);
        }}
      />

      {/* Hamburger Overlay Menu */}
      <div
        ref={menuRef}
        className={cn(
          `hamburger-overlay`,
          menuOpen && "open"
        )}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "100vh",
          background: "#6c8cff",
          zIndex: 999,
          clipPath: menuOpen ? "circle(150% at 60px 60px)" : "circle(0px at 60px 60px)",
          transition: "clip-path 1.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
        }}
        aria-hidden={!menuOpen}
      >
        <ul style={{ listStyle: "none", padding: 0, margin: 0, textAlign: "center" }}>
          {[
            { label: "Dashboard", href: "/dashboard", icon: "🏠" },
            { label: "Courses", href: "/dashboard/courses", icon: "📚" },
            { label: "Analytics", href: "/dashboard/analytics", icon: "📈" },
            { label: "Users", href: "/dashboard/users", icon: "👥" },
            { label: "Settings", href: "/dashboard/settings", icon: "⚙️" },
          ].map((item, index) => (
            <li
              key={index}
              className="menu-item"
              style={{
                padding: "1rem",
                color: "#fff",
                cursor: "pointer",
                transition: `all 0.3s ease ${index * 0.1}s`,
              }}
              onClick={() => handleMenuItemClick(item)}
            >
              <span>{item.icon} {item.label}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Hamburger Button */}
      <button
        className="hamburger-button"
        onClick={toggleMenu}
        style={{
          position: "absolute",
          left: "60px",
          top: "60px",
          zIndex: 1000,
          width: "48px",
          height: "48px",
          borderRadius: "20px",
          background: "#6c8cff",
          border: "none",
          cursor: "pointer",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
        aria-label="Toggle menu"
      >
        {menuOpen ? (
          <X color="#fff" size={24} />
        ) : (
          <Menu color="#fff" size={24} />
        )}
      </button>

      {/* Main content */}
      <div className={mainClass}>
        <header className="navbar">
          <div className="navbar-left">
            <button
              className="menu-btn"
              onClick={handleSidebarToggle}
              aria-label="Toggle sidebar"
            >
              {isDesktop ? (sidebarCollapsed ? "☰" : "☰") : "☰"}
            </button>
            <h4 className="page-title">Dashboard</h4>
          </div>

          <div className="navbar-right">
            <div className="search-wrap">
              <input className="search-input" placeholder="Search anything..." />
            </div>
            <div className="profile-wrap">
              <span className="user-avatar">G</span>
              <NavLink to="/useraccount" className="btn-profile">
                Profile
              </NavLink>
            </div>
          </div>
        </header>

        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
