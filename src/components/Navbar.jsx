
import { NavLink, useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const token = localStorage.getItem("token");

  let user = null;

  try {
    user = JSON.parse(localStorage.getItem("user") || "null");
  } catch {
    user = null;
  }

  // Hide public navbar on role-based layouts
  if (
    location.pathname.startsWith("/admin") ||
    location.pathname.startsWith("/organizer") ||
    location.pathname.startsWith("/user")
  ) {
    return null;
  }

  const closeMenu = () => setMenuOpen(false);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    closeMenu();
    navigate("/login");
  };

  const getInitial = () =>
    user?.name?.trim()?.charAt(0)?.toUpperCase() || "U";

  return (
    <header className="professional-navbar">
      <div className="navbar-container">

        {/* Brand */}
        <NavLink to="/user/events" className="professional-brand" onClick={closeMenu}>
          <span className="professional-brand-icon">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 5h16v14H4z" />
              <path d="M8 3v4M16 3v4M4 10h16" />
              <path d="m9 15 2 2 4-4" />
            </svg>
          </span>

          <span className="professional-brand-text">
            Event<span>Book</span>
            <small>EVENT MANAGEMENT PLATFORM</small>
          </span>
        </NavLink>

        {/* Mobile Menu */}
        <button
          className={`professional-menu-toggle ${menuOpen ? "is-open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          <span />
          <span />
          <span />
        </button>

        {/* Navigation */}
        <nav className={`professional-nav-links ${menuOpen ? "menu-open" : ""}`}>

          <NavLink
            to="/user/events"
            onClick={closeMenu}
            className={({ isActive }) =>
              `professional-nav-link ${isActive ? "active" : ""}`
            }
          >
            Events
          </NavLink>

          {token && (
            <NavLink
              to="/user/my-bookings"
              onClick={closeMenu}
              className={({ isActive }) =>
                `professional-nav-link ${isActive ? "active" : ""}`
              }
            >
              My Bookings
            </NavLink>
          )}

          {token ? (
            <div className="professional-user-area">
              <div className="professional-user-profile">
                <span className="professional-user-avatar">
                  {getInitial()}
                </span>

                <div className="professional-user-info">
                  <span className="professional-user-label">
                    SIGNED IN AS
                  </span>
                  <strong>{user?.name || "User"}</strong>
                </div>
              </div>

              <button
                className="professional-logout-button"
                onClick={handleLogout}
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="professional-auth-actions">
              <NavLink
                to="/login"
                onClick={closeMenu}
                className="professional-login-link"
              >
                Login
              </NavLink>

              <NavLink
                to="/register"
                onClick={closeMenu}
                className="professional-register-link"
              >
                Get Started →
              </NavLink>
            </div>
          )}

        </nav>
      </div>
    </header>
  );
}

export default Navbar;
