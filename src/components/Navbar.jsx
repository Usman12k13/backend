import React, { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import Avatar from 'react-avatar';
import '../CSS/Navbar.css';
import '../CSS/NavLinks.css';
import '../CSS/Dropdown.css';
import '../CSS/NavbarTitle.css';
import Logo from '../assets/images/UsmanLogo.jpg';

function Navbar({ user, setUser }) {
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('theme') === 'dark');
  const [searchTerm, setSearchTerm] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [showAccountMenu, setShowAccountMenu] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('bg-dark', 'text-white');
    } else {
      document.body.classList.remove('bg-dark', 'text-white');
    }
    localStorage.setItem('theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  // ✅ Sync with UserAccount logout/delete
  useEffect(() => {
    const handleStorageChange = () => {
      const storedUser = localStorage.getItem('loggedInUser');
      setUser(storedUser ? JSON.parse(storedUser) : null);
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [setUser]);

  const toggleTheme = () => setDarkMode(prev => !prev);
  const toggleSearch = () => setShowSearch(prev => !prev);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/search?query=${encodeURIComponent(searchTerm.trim())}`);
      setSearchTerm('');
      setShowSearch(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('loggedInUser');
    setUser(null);
    navigate('/');
  };

  const linkClass = darkMode ? 'nav-link text-white nav-box' : 'nav-link text-dark nav-box';

  return (
    <nav className={`navbar navbar-expand-lg ${darkMode ? 'navbar-dark bg-dark' : 'navbar-light bg-light'} shadow sticky-top py-3`}>
      <div className="container-fluid d-flex flex-column position-relative">

        {/* Top Row */}
        <div className="w-100 d-flex justify-content-between align-items-center px-3 mb-2">
          <Link to="/" className="d-flex align-items-center">
            <img src={Logo} alt="Logo" className="navbar-logo me-2" />
          </Link>

          <Link className="navbar-brand fw-bold fs-2 text-uppercase brand-hover text-center" to="/">
            Usman
          </Link>

          {/* User Account Dropdown */}
          <div className="position-relative ms-auto" style={{ minWidth: '180px' }}>
            <div
              className="d-flex align-items-center gap-2 btn btn-outline-secondary w-100"
              style={{ cursor: 'pointer' }}
              onClick={() => setShowAccountMenu(prev => !prev)}
            >
              <Avatar
                name={user?.name || 'Guest'}
                src={user?.profilePic || null}
                size="32"
                round={true}
              />
              <span>{user ? user.name : 'My Account'}</span>
              <span>{showAccountMenu ? '▲' : '▼'}</span>
            </div>

            {showAccountMenu && (
              <div className={`dropdown-menu dropdown-menu-end ${darkMode ? 'dropdown-menu-dark' : ''} show p-2`} style={{ position: 'absolute', top: '100%', right: 0, minWidth: '220px', borderRadius: '8px' }}>
                
                {user && (
                  <div className="d-flex flex-column align-items-center text-center mb-2">
                    <Avatar
                      name={user.name}
                      src={user.profilePic || null}
                      size="60"
                      round={true}
                    />
                    <strong>{user.name}</strong>
                    <small className="text-muted">Member since {user.joined || 'N/A'}</small>
                  </div>
                )}

                <hr className="my-1" />

                {user ? (
                  <>
                    <NavLink className="dropdown-item" to="/dashboard">Dashboard</NavLink>
                    <NavLink className="dropdown-item" to="/useraccount">Profile</NavLink>
                    <button className="dropdown-item text-danger" onClick={handleLogout}>Logout</button>
                  </>
                ) : (
                  <>
                    <NavLink className="dropdown-item" to="/login">Login</NavLink>
                    <NavLink className="dropdown-item" to="/signup">Signup</NavLink>
                  </>
                )}

                <hr className="my-1" />

                <button className="btn btn-outline-secondary w-100 btn-sm" onClick={toggleTheme}>
                  {darkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Navigation Links */}
        <div className="d-flex justify-content-start align-items-center w-100 flex-wrap px-3 gap-2">
          <div className="d-flex gap-3 flex-wrap align-items-center">
            <NavLink className={linkClass} to="/">Home</NavLink>
            <NavLink className={linkClass} to="/about-us">About</NavLink>
            <NavLink className={linkClass} to="/contact">Contact</NavLink>

            <div className="nav-item dropdown">
              <span className={`${linkClass} dropdown-toggle`} data-bs-toggle="dropdown" role="button">
                Projects
              </span>
              <ul className={`dropdown-menu ${darkMode ? 'dropdown-menu-dark' : ''}`}>
                <li><NavLink className="dropdown-item" to="/projects/web">Web Projects</NavLink></li>
                <li><NavLink className="dropdown-item" to="/projects/mobile">Mobile Apps</NavLink></li>
                <li><NavLink className="dropdown-item" to="/projects/ai">AI Platforms</NavLink></li>
              </ul>
            </div>

            <NavLink className={linkClass} to="/domain">Domain</NavLink>
            <NavLink className={linkClass} to="/hosting">Hosting</NavLink>
            <NavLink className={linkClass} to="/courses">Courses</NavLink>
          </div>

          <div className="d-flex align-items-center gap-2 ms-auto">
            <button className="btn btn-outline-light btn-sm" onClick={toggleSearch}>🔍</button>
          </div>
        </div>

        {/* Search Form */}
        {showSearch && (
          <form className="d-flex justify-content-start mt-2 px-3 gap-2" onSubmit={handleSearch}>
            <input
              className="form-control"
              type="search"
              placeholder="Search..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ maxWidth: '250px' }}
            />
            <button className="btn btn-outline-success" type="submit">Go</button>
          </form>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
