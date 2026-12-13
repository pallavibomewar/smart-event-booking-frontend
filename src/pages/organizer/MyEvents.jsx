
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";

function MyEvents() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [updatingEvent, setUpdatingEvent] = useState(null);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/events/my-events");
      setEvents(response.data.data || []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load your events."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const handleStatusChange = async (event) => {
    const isPublished = event.status === "published";

    const confirmed = window.confirm(
      `Are you sure you want to ${
        isPublished ? "unpublish" : "publish"
      } this event?`
    );

    if (!confirmed) return;

    try {
      setUpdatingEvent(event._id);
      setError("");

      const endpoint = isPublished
        ? `/events/${event._id}/unpublish`
        : `/events/${event._id}/publish`;

      await api.patch(endpoint);

      setEvents((previousEvents) =>
        previousEvents.map((item) =>
          item._id === event._id
            ? {
                ...item,
                status: isPublished ? "draft" : "published",
              }
            : item
        )
      );
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to update event status."
      );
    } finally {
      setUpdatingEvent(null);
    }
  };

  const filteredEvents =
    statusFilter === "all"
      ? events
      : events.filter((event) => event.status === statusFilter);

  const publishedCount = events.filter(
    (event) => event.status === "published"
  ).length;

  const draftCount = events.filter(
    (event) => event.status === "draft"
  ).length;

  const formatDate = (date) => {
    if (!date) return "Not specified";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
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
          <span className="section-label">ORGANIZER WORKSPACE</span>
          <h1>My Events</h1>
          <p>
            View and manage your events, track their status
            and keep your listings up to date.
          </p>
        </div>

        <Link
          to="/organizer/events/create"
          className="dashboard-role"
        >
          + Create Event
        </Link>
      </div>

      {/* Event Summary */}
      <div className="dashboard-stats">
        <div className="dashboard-stat-card">
          <span className="stat-icon">📅</span>
          <p>Event Management</p>
          <h3>{events.length}</h3>
          <span>Total events created</span>
        </div>

        <div className="dashboard-stat-card">
          <span className="stat-icon">🎟️</span>
          <p>Published Events</p>
          <h3>{publishedCount}</h3>
          <span>Visible to event visitors</span>
        </div>

        <div className="dashboard-stat-card">
          <span className="stat-icon">📝</span>
          <p>Draft Events</p>
          <h3>{draftCount}</h3>
          <span>Waiting to be published</span>
        </div>
      </div>

      {/* Event Listings */}
      <div className="dashboard-section">
        <div className="dashboard-section-heading">
          <div>
            <h2>Event Listings</h2>
            <p>Manage all the events you have created.</p>
          </div>

          <button
            type="button"
            className="dashboard-action-card"
            onClick={fetchEvents}
            disabled={loading}
          >
            ↻ Refresh Events
          </button>
        </div>

        {/* Filters */}
        <div className="manage-event-filters">
          {["all", "published", "draft"].map((status) => (
            <button
              type="button"
              key={status}
              className={statusFilter === status ? "active" : ""}
              onClick={() => setStatusFilter(status)}
            >
              {status === "all"
                ? "All Events"
                : status.charAt(0).toUpperCase() + status.slice(1)}

              <span>
                {status === "all"
                  ? events.length
                  : events.filter(
                      (event) => event.status === status
                    ).length}
              </span>
            </button>
          ))}
        </div>

        <p className="events-result-count">
          Showing {filteredEvents.length} of {events.length} events
        </p>

        {/* Error */}
        {error && (
          <div className="event-error-message">
            <span>!</span> {error}
          </div>
        )}

        {/* Loading */}
        {loading ? (
          <div className="manage-events-loading">
            <div className="events-loader"></div>
            <p>Loading your events...</p>
          </div>
        ) : filteredEvents.length === 0 ? (
          /* Empty State */
          <div className="manage-events-empty">
            <div className="empty-event-icon">📅</div>

            <h3>No events found</h3>

            <p>
              {events.length === 0
                ? "You haven't created any events yet. Create your first event to get started."
                : "There are no events in this category. Try another filter."}
            </p>

            {events.length === 0 && (
              <Link
                to="/organizer/events/create"
                className="dashboard-role"
              >
                + Create Your First Event
              </Link>
            )}
          </div>
        ) : (
          /* Events Table */
          <div className="manage-events-table-wrapper">
            <table className="manage-events-table">
              <thead>
                <tr>
                  <th>EVENT DETAILS</th>
                  <th>LOCATION</th>
                  <th>EVENT DATE</th>
                  <th>CAPACITY</th>
                  <th>TICKET PRICE</th>
                  <th>STATUS</th>
                  <th>ACTIONS</th>
                </tr>
              </thead>

              <tbody>
                {filteredEvents.map((event) => (
                  <tr key={event._id}>
                    <td>
                      <div className="event-table-name">
                        <strong>{event.title}</strong>
                        <small>
                          Event ID: {event._id.slice(-8)}
                        </small>
                      </div>
                    </td>

                    <td>
                      <span className="event-location">
                        <span>⌖</span>
                        {event.location || "Not specified"}
                      </span>
                    </td>

                    <td>
                      <span className="event-date">
                        {formatDate(event.startDate)}
                      </span>
                    </td>

                    <td>
                      <span className="event-capacity">
                        {event.capacity ?? 0} <small>seats</small>
                      </span>
                    </td>

                    <td>
                      <strong className="event-price">
                        ₹{formatPrice(event.ticketPrice)}
                      </strong>
                    </td>

                    <td>
                      <span
                        className={`manage-event-status ${
                          event.status === "published"
                            ? "published"
                            : "draft"
                        }`}
                      >
                        <span></span>
                        {event.status || "draft"}
                      </span>
                    </td>

                    <td>
                      <div className="event-action-buttons">
                        <Link
                          to={`/organizer/events/edit/${event._id}`}
                          className="event-edit-button"
                        >
                          Edit
                        </Link>

                        <button
                          type="button"
                          className={`toggle-event-button ${
                            event.status === "published"
                              ? "unpublish"
                              : "publish"
                          }`}
                          onClick={() => handleStatusChange(event)}
                          disabled={updatingEvent === event._id}
                        >
                          {updatingEvent === event._id
                            ? "Updating..."
                            : event.status === "published"
                              ? "Unpublish"
                              : "Publish"}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {!loading && filteredEvents.length > 0 && (
          <div className="manage-events-table-footer">
            <span>
              Showing {filteredEvents.length} event(s)
            </span>
            <span>EventBook Organizer Workspace</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default MyEvents;
