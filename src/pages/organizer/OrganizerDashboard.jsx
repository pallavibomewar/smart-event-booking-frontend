
import { Link } from "react-router-dom";

function OrganizerDashboard() {
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const organizerActions = [
    {
      title: "Create Event",
      description: "Create and publish a new event for your audience.",
      link: "/organizer/events/create",
      icon: "➕",
    },
    {
      title: "My Events",
      description: "View and manage the events you have created.",
      link: "/organizer/events",
      icon: "📅",
    },
    {
      title: "Browse Events",
      description: "Explore events available on EventBook.",
      link: "/events",
      icon: "🔍",
    },
  ];

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <div>
          <span className="section-label">ORGANIZER WORKSPACE</span>
          <h1>Organizer Dashboard</h1>
          <p>
            Welcome back, {user?.name || "Organizer"}.
            Manage your events and reach your audience.
          </p>
        </div>

        <span className="dashboard-role">Organizer</span>
      </div>

      <div className="dashboard-stats">
        <div className="dashboard-stat-card">
          <span className="stat-icon">📅</span>
          <p>Event Management</p>
          <h3>My Events</h3>
          <span>Manage your created events</span>
        </div>

        <div className="dashboard-stat-card">
          <span className="stat-icon">🎟️</span>
          <p>Ticket Management</p>
          <h3>Bookings</h3>
          <span>Monitor event registrations</span>
        </div>

        <div className="dashboard-stat-card">
          <span className="stat-icon">📈</span>
          <p>Event Performance</p>
          <h3>Analytics</h3>
          <span>Track your event activity</span>
        </div>
      </div>

      <div className="dashboard-section">
        <div className="dashboard-section-heading">
          <h2>Quick Actions</h2>
          <p>Manage your event operations.</p>
        </div>

        <div className="dashboard-action-grid">
          {organizerActions.map((action) => (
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
      </div>
    </div>
  );
}

export default OrganizerDashboard;
