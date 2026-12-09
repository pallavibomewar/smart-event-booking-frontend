
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

function Events() {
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

  if (loading) {
    return <h2 className="page-message">Loading events...</h2>;
  }

  if (error) {
    return <p className="error-message">{error}</p>;
  }

  return (
    <div className="container events-container">
      <div className="events-heading">
        <span className="section-label">DISCOVER EXPERIENCES</span>
        <h1>Explore Amazing Events</h1>
        <p>
          Find exciting experiences, connect with people, and book
          your next unforgettable event.
        </p>
      </div>

      <div className="events-summary">
        <h2>Upcoming Events</h2>
        <span>{events.length} Events Available</span>
      </div>

      {events.length === 0 ? (
        <div className="empty-state">
          <h2>No events available</h2>
          <p>Please check back later for upcoming events.</p>
        </div>
      ) : (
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
                    {event.startDate
                      ? new Date(event.startDate).toLocaleDateString(
                          "en-IN",
                          {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          }
                        )
                      : "Not specified"}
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
                    <strong>₹{event.ticketPrice ?? 0}</strong>
                  </div>

                  <Link
                    to={`/events/${event._id}`}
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
  );
}

export default Events;
