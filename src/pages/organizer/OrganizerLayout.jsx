
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";

function OrganizerLayout() {
  const navigate = useNavigate();
  const location = useLocation();

  const user = JSON.parse(localStorage.getItem("user") || "null");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const getInitial = () =>
    user?.name?.trim()?.charAt(0)?.toUpperCase() || "O";

  const getPageTitle = () => {
    const path = location.pathname;

    if (path === "/organizer/dashboard") return "Dashboard";
    if (path === "/organizer/my-events") return "Manage My Events";
    if (path === "/organizer/events/create") return "Create Event";
    if (path.startsWith("/organizer/events/")) return "Event Details";
    if (path === "/organizer/events") return "Browse Events";

    return "Organizer Workspace";
  };

  const navClass = ({ isActive }) =>
    isActive ? "admin-nav-link active" : "admin-nav-link";

  return (
    <div className="admin-layout">

      {/* Sidebar */}
      <aside className="admin-sidebar">

        {/* EventBook Brand */}
        <div className="admin-brand">
          <div className="admin-brand-icon">
            <svg
              viewBox="0 0 48 48"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect
                x="7"
                y="11"
                width="34"
                height="31"
                rx="7"
                stroke="currentColor"
                strokeWidth="3.5"
              />
              <path
                d="M16 6V16M32 6V16M8 21H40"
                stroke="currentColor"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <path
                d="M24 24L27 30L34 31L29 36L30 42L24 39L18 42L19 36L14 31L21 30L24 24Z"
                fill="currentColor"
              />
            </svg>
          </div>

          <div className="admin-brand-text">
            <strong>
              Event<span>Book</span>
            </strong>
            <small>ORGANIZER PANEL</small>
          </div>
        </div>

        <div className="admin-sidebar-divider"></div>

        {/* Navigation */}
        <div className="admin-sidebar-label">
          MAIN MENU
        </div>

        <nav className="admin-sidebar-nav">

          {/* Dashboard */}
          <NavLink
            to="/organizer/dashboard"
            end
            className={navClass}
          >
            <svg viewBox="0 0 24 24" fill="none">
              <rect x="3" y="3" width="8" height="8" rx="2" />
              <rect x="13" y="3" width="8" height="5" rx="2" />
              <rect x="13" y="10" width="8" height="11" rx="2" />
              <rect x="3" y="13" width="8" height="8" rx="2" />
            </svg>
            <span>Dashboard</span>
          </NavLink>

          {/* Manage Events */}
          <NavLink
            to="/organizer/my-events"
            className={navClass}
          >
            <svg viewBox="0 0 24 24" fill="none">
              <rect x="3" y="5" width="18" height="16" rx="2" />
              <path d="M16 3v4M8 3v4M3 10h18" />
              <path d="m9 15 2 2 4-4" />
            </svg>
            <span>Manage My Events</span>
          </NavLink>

          {/* Create Event */}
          <NavLink
            to="/organizer/events/create"
            className={navClass}
          >
            <svg viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 8v8M8 12h8" />
            </svg>
            <span>Create Event</span>
          </NavLink>

        </nav>

        {/* Bottom Organizer Profile */}
        <div className="admin-sidebar-bottom">

          <div className="admin-sidebar-divider"></div>

          <div className="admin-profile">

            <div className="admin-avatar">
              {getInitial()}
              <span className="admin-avatar-status"></span>
            </div>

            <div className="admin-profile-info">
              <strong>{user?.name || "Organizer"}</strong>
              <small>Organizer</small>
            </div>

            <span className="admin-profile-badge">
              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="m9 12 2 2 4-4" />
              </svg>
            </span>

          </div>
        </div>

      </aside>

      {/* Main Content */}
      <main className="admin-main">

        {/* Topbar */}
        <header className="admin-topbar">

          <div>
            <h2>{getPageTitle()}</h2>
            <p>
              Welcome back, {user?.name || "Organizer"}!
            </p>
          </div>

          <div className="admin-header-actions">

            <div className="admin-topbar-profile">
              <span className="admin-topbar-avatar">
                {getInitial()}
              </span>
              <span>{user?.name || "Organizer"}</span>
            </div>

            <button
              className="admin-header-logout"
              onClick={handleLogout}
            >
              <span>↪</span>
              Logout
            </button>

          </div>

        </header>

        {/* Page Content */}
        <div className="admin-workspace-content">
          <Outlet />
        </div>

        {/* Footer */}
        <footer className="admin-dashboard-footer">

          <div>
            <strong>✦ EventBook</strong>
            <p>Event Management Platform</p>
          </div>

          <span>
            © {new Date().getFullYear()} EventBook. All rights reserved.
          </span>

          <span className="admin-footer-status">
            <span></span>
            System Active
          </span>

        </footer>

      </main>
    </div>
  );
}

export default OrganizerLayout;
