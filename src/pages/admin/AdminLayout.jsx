
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";

function AdminLayout() {
  const navigate = useNavigate();
  const location = useLocation();

  const user = JSON.parse(localStorage.getItem("user") || "null");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const getPageTitle = () => {
    const path = location.pathname;

    if (path === "/admin/dashboard") return "Dashboard";
    if (path === "/admin/users") return "User Management";
    if (path === "/admin/bookings") return "Booking Management";

    return "Admin Panel";
  };

  const getInitial = () =>
    user?.name?.trim()?.charAt(0)?.toUpperCase() || "A";

  const navClass = ({ isActive }) =>
    isActive ? "admin-nav-link active" : "admin-nav-link";

  return (
    <div className="admin-layout">

      {/* Sidebar */}

<aside className="admin-sidebar">

  {/* Brand */}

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
    <strong>Event<span>Book</span></strong>
    <small>ADMIN PANEL</small>
  </div>
</div>

  <div className="admin-sidebar-divider"></div>

  {/* Navigation */}
  <div className="admin-sidebar-label">
    MAIN MENU
  </div>

  <nav className="admin-sidebar-nav">

    <NavLink
      to="/admin/dashboard"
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

    <NavLink
      to="/admin/users"
      className={navClass}
    >
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="10" cy="7" r="4" />
        <path d="M20 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
      <span>User Management</span>
    </NavLink>

    <NavLink
      to="/admin/bookings"
      className={navClass}
    >
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M4 5h16v4a2 2 0 0 0 0 4v6H4v-6a2 2 0 0 0 0-4V5Z" />
        <path d="M13 5v2M13 11v2M13 17v2" />
      </svg>
      <span>Booking Management</span>
    </NavLink>

  </nav>

  <div className="admin-sidebar-bottom">

    <div className="admin-sidebar-divider"></div>

    <div className="admin-profile">
      <div className="admin-avatar">
        {getInitial()}
      </div>

      <div className="admin-profile-info">
        <strong>{user?.name || "Admin"}</strong>
        <small>
          <span className="admin-online-dot"></span>
          Administrator
        </small>
      </div>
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
              Welcome back, {user?.name || "Admin"}!
            </p>
          </div>

          <div className="admin-header-actions">

            <div className="admin-topbar-profile">
              <span className="admin-topbar-avatar">
                {getInitial()}
              </span>

              <span>{user?.name || "Admin"}</span>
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

export default AdminLayout;
