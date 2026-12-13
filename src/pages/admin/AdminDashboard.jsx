
import { Link } from "react-router-dom";

function AdminDashboard() {
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const adminActions = [
    {
      title: "Manage Events",
      description: "View, edit, publish and manage all platform events.",
      link: "/admin/events",
      icon: "📅",
    },
    {
      title: "Create Event",
      description: "Add a new event to the EventBook platform.",
      link: "/admin/events/create",
      icon: "➕",
    },
    {
      title: "Manage Users",
      description: "View users and manage their account roles.",
      link: "/admin/users",
      icon: "👥",
    },
  ];

  return (
    <div className="admin-content">
      <div className="admin-welcome">
        <div>
          <span className="section-label">ADMINISTRATION</span>
          <h1>Welcome to EventBook</h1>
          <p>
            Welcome back, {user?.name || "Admin"}. Manage events,
            users and platform activities from one place.
          </p>
        </div>

        <span className="dashboard-role">Administrator</span>
      </div>

      <div className="dashboard-stats">
        <div className="dashboard-stat-card">
          <span className="stat-icon">📊</span>
          <p>Platform Overview</p>
          <h3>Dashboard</h3>
          <span>Monitor platform activity</span>
        </div>

        <div className="dashboard-stat-card">
          <span className="stat-icon">📅</span>
          <p>Event Management</p>
          <h3>Events</h3>
          <span>Manage platform events</span>
        </div>

        <div className="dashboard-stat-card">
          <span className="stat-icon">👥</span>
          <p>User Management</p>
          <h3>Users</h3>
          <span>Manage registered accounts</span>
        </div>
      </div>

      <section className="dashboard-section">
        <div className="dashboard-section-heading">
          <h2>Quick Actions</h2>
          <p>Access your administration tools.</p>
        </div>

        <div className="dashboard-action-grid">
          {adminActions.map((action) => (
            <Link
              to={action.link}
              className="dashboard-action-card"
              key={action.title}
            >
              <span className="action-icon">{action.icon}</span>
              <h3>{action.title}</h3>
              <p>{action.description}</p>
              <span className="action-link">Open section →</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

export default AdminDashboard;
