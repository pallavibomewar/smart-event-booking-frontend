
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";
function UserEvent() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await api.get("/events");

        const eventList = Array.isArray(response.data)
          ? response.data
          : response.data.data || [];

        setEvents(eventList);
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to load events."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  const formatDate = (date) => {
    if (!date) return "Not specified";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const formatPrice = (price) =>
    Number(price || 0).toLocaleString("en-IN");

  return (
    <div className="dashboard-page">

      {/* Page Header */}
      <div className="dashboard-header">
        <div>
          <span className="section-label">
            DISCOVER EXPERIENCES
          </span>

          <h1>Explore Amazing Events</h1>

          <p>
            Find exciting experiences, connect with people,
            and book your next unforgettable event.
          </p>
        </div>

        <span className="dashboard-role">
          🎟️ EventBook
        </span>
      </div>

      {/* Event Summary */}
      <div className="dashboard-stats">

        <div className="dashboard-stat-card">
          <span className="stat-icon">📅</span>
          <p>Event Discovery</p>
          <h3>{events.length}</h3>
          <span>Events available to explore</span>
        </div>

        <div className="dashboard-stat-card">
          <span className="stat-icon">🎫</span>
          <p>Ticket Booking</p>
          <h3>Easy</h3>
          <span>Book your favourite experiences</span>
        </div>

        <div className="dashboard-stat-card">
          <span className="stat-icon">✨</span>
          <p>New Experiences</p>
          <h3>Explore</h3>
          <span>Discover something exciting</span>
        </div>

      </div>

      {/* Events Section */}
      <div className="dashboard-section">

        <div className="dashboard-section-heading">
          <div>
            <h2>Upcoming Events</h2>
            <p>
              Explore available events and find your next experience.
            </p>
          </div>

          <span className="events-result-count">
            {events.length} Events Available
          </span>
        </div>

        {/* Loading */}
        {loading ? (
          <div className="manage-events-loading">
            <div className="events-loader"></div>
            <p>Loading events...</p>
          </div>
        ) : error ? (
          /* Error */
          <div className="event-error-message">
            <span>!</span> {error}
          </div>
        ) : events.length === 0 ? (
          /* Empty State */
          <div className="manage-events-empty">
            <div className="empty-event-icon">📅</div>

            <h3>No events available</h3>

            <p>
              Please check back later for upcoming events.
            </p>
          </div>
        ) : (
          /* Event Cards */
          <div className="event-grid">

            {events.map((event) => (
              <div className="event-card" key={event._id}>

                <div className="event-card-top">
                  <span className="category-badge">
                    {event.category || "General"}
                  </span>

                  <span className="event-status">
                    {event.status || "Event"}
                  </span>
                </div>

                <div className="event-card-content">

                  <h2>{event.title}</h2>

                  <p className="event-description">
                    {event.description?.slice(0, 120) ||
                      "Discover this exciting event and book your tickets today."}

                    {event.description?.length > 120 ? "..." : ""}
                  </p>

                  <div className="event-info">

                    <p>
                      <span>📅</span>
                      <strong>Date</strong>
                      {formatDate(event.startDate)}
                    </p>

                    <p>
                      <span>📍</span>
                      <strong>Venue</strong>
                      {event.location || "Not specified"}
                    </p>

                    <p>
                      <span>🎟️</span>
                      <strong>Available Seats</strong>
                      {event.availableSeats ?? 0}
                    </p>

                  </div>

                  <div className="event-card-footer">

                    <div className="event-price">
                      <small>Ticket Price</small>
                      <strong>
                        ₹{formatPrice(event.ticketPrice)}
                      </strong>
                    </div>

                    <Link
                      to={`/user/events/${event._id}`}
                      className="primary-link"
                    >
                      View Details →
                    </Link>

                  </div>

                </div>
              </div>
            ))}

          </div>
        )}

      </div>
    </div>
  );
}

export default UserEvent;
