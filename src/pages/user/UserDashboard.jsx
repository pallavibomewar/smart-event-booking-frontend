
import { Link } from "react-router-dom";

function UserDashboard() {
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const userActions = [
    {
      title: "Explore Events",
      description: "Discover upcoming events and find experiences you enjoy.",
      link: "/events",
      icon: "🔍",
    },
    {
      title: "My Bookings",
      description: "View your tickets, booking history and booking status.",
      link: "/my-bookings",
      icon: "🎟️",
    },
    {
      title: "Upcoming Events",
      description: "Browse events and book your next experience.",
      link: "/events",
      icon: "📅",
    },
  ];

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <div>
          <span className="section-label">YOUR EVENTBOOK SPACE</span>
          <h1>Welcome, {user?.name || "User"}!</h1>
          <p>
            Discover exciting events and manage all your bookings
            from one place.
          </p>
        </div>

        <span className="dashboard-role">Event Member</span>
      </div>

      <div className="dashboard-stats">
        <div className="dashboard-stat-card">
          <span className="stat-icon">🎟️</span>
          <p>My Bookings</p>
          <h3>My Tickets</h3>
          <span>View your reservations</span>
        </div>

        <div className="dashboard-stat-card">
          <span className="stat-icon">📅</span>
          <p>Discover</p>
          <h3>Events</h3>
          <span>Explore available events</span>
        </div>

        <div className="dashboard-stat-card">
          <span className="stat-icon">👤</span>
          <p>Account</p>
          <h3>{user?.role || "User"}</h3>
          <span>Your account type</span>
        </div>
      </div>

      <div className="dashboard-section">
        <div className="dashboard-section-heading">
          <h2>Quick Actions</h2>
          <p>Everything you need for your event experience.</p>
        </div>

        <div className="dashboard-action-grid">
          {userActions.map((action) => (
            <Link
              to={action.link}
              className="dashboard-action-card"
              key={action.title}
            >
              <span className="action-icon">{action.icon}</span>
              <h3>{action.title}</h3>
              <p>{action.description}</p>
              <span className="action-link">Explore now →</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export default UserDashboard;
