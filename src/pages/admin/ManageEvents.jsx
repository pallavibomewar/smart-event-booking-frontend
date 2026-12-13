
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";

function ManageEvents() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [updatingId, setUpdatingId] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const fetchEvents = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/events");
      const result = response.data;

      const eventList = Array.isArray(result)
        ? result
        : Array.isArray(result.data)
          ? result.data
          : [];

      setEvents(eventList);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load events."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const publishedCount = events.filter(
    (event) => event.status === "published"
  ).length;

  const draftCount = events.filter(
    (event) => event.status !== "published"
  ).length;

  const filteredEvents = useMemo(() => {
    return events.filter((event) => {
      const matchesSearch =
        event.title?.toLowerCase().includes(search.toLowerCase()) ||
        event.location?.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "all" ||
        (statusFilter === "published" && event.status === "published") ||
        (statusFilter === "draft" && event.status !== "published");

      return matchesSearch && matchesStatus;
    });
  }, [events, search, statusFilter]);

  const handleStatusChange = async (event) => {
    const eventId = event._id || event.id;
    const isPublished = event.status === "published";

    try {
      setUpdatingId(eventId);
      setError("");
      setMessage("");

      if (isPublished) {
        await api.patch(`/events/${eventId}/unpublish`);
        setMessage("Event unpublished successfully.");
      } else {
        await api.patch(`/events/${eventId}/publish`);
        setMessage("Event published successfully.");
      }

      await fetchEvents();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to update event status."
      );
    } finally {
      setUpdatingId("");
    }
  };

  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="manage-events-page">

      {/* Page Header */}
      <div className="manage-events-header">
        <div>
          <span className="manage-events-label">
            EVENT MANAGEMENT
          </span>
          <h1>Manage Events</h1>
          <p>
            View, organize and manage all events on your platform.
          </p>
        </div>

        <Link
          to="/admin/events/create"
          className="create-event-button"
        >
          <span>＋</span> Create New Event
        </Link>
      </div>

      {/* Notifications */}
      {message && (
        <div className="event-success-message">
          <span>✓</span> {message}
        </div>
      )}

      {error && (
        <div className="event-error-message">
          <span>!</span> {error}
        </div>
      )}

      {/* Summary Cards */}
      <div className="event-summary-grid">
        <div className="event-summary-card">
          <div className="event-summary-icon total-icon">▦</div>
          <div>
            <span>Total Events</span>
            <h2>{events.length}</h2>
          </div>
        </div>

        <div className="event-summary-card">
          <div className="event-summary-icon published-icon">✓</div>
          <div>
            <span>Published Events</span>
            <h2>{publishedCount}</h2>
          </div>
        </div>

        <div className="event-summary-card">
          <div className="event-summary-icon draft-icon">◷</div>
          <div>
            <span>Draft Events</span>
            <h2>{draftCount}</h2>
          </div>
        </div>
      </div>

      {/* Events Table Section */}
      <section className="events-management-section">

        <div className="events-management-heading">
          <div>
            <h2>All Events</h2>
            <p>Manage your event listings and publication status.</p>
          </div>

          <button
            type="button"
            className="events-refresh-button"
            onClick={fetchEvents}
            disabled={loading}
          >
            ↻ Refresh
          </button>
        </div>

        {/* Search and Filters */}
        <div className="events-toolbar">

          <div className="events-search-box">
            <span>⌕</span>
            <input
              type="text"
              placeholder="Search by event name or location..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="events-filter-group">
            {["all", "published", "draft"].map((status) => (
              <button
                type="button"
                key={status}
                className={
                  statusFilter === status
                    ? "events-filter-button active"
                    : "events-filter-button"
                }
                onClick={() => setStatusFilter(status)}
              >
                {status === "all"
                  ? "All Events"
                  : status === "published"
                    ? "Published"
                    : "Draft"}
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        {loading ? (
          <div className="events-loading-state">
            <div className="events-loader"></div>
            <p>Loading events...</p>
          </div>
        ) : filteredEvents.length === 0 ? (
          <div className="events-empty-state">
            <div className="events-empty-icon">▦</div>
            <h3>No events found</h3>
            <p>
              {search || statusFilter !== "all"
                ? "Try changing your search or filter."
                : "Create your first event to get started."}
            </p>

            {!search && statusFilter === "all" && (
              <Link
                to="/admin/events/create"
                className="create-event-button"
              >
                ＋ Create Event
              </Link>
            )}
          </div>
        ) : (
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
                {filteredEvents.map((event) => {
                  const eventId = event._id || event.id;

                  return (
                    <tr key={eventId}>
                      <td>
                        <div className="event-table-name">
                          <div className="event-table-icon">E</div>
                          <div>
                            <strong>{event.title}</strong>
                            <small>
                              ID: {String(eventId).slice(-8)}
                            </small>
                          </div>
                        </div>
                      </td>

                      <td>
                        <span className="event-location-cell">
                          {event.location || "N/A"}
                        </span>
                      </td>

                      <td>{formatDate(event.startDate)}</td>

                      <td>
                        <span className="event-capacity-cell">
                          {event.capacity ?? "N/A"}
                        </span>
                      </td>

                      <td>
                        <strong className="event-price-cell">
                          ₹{event.ticketPrice ?? 0}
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
                        <div className="manage-event-actions">
                          <Link
                            to={`/admin/events/edit/${eventId}`}
                            className="edit-event-button"
                          >
                            Edit
                          </Link>

                          <button
                            type="button"
                            className="toggle-event-button"
                            disabled={updatingId === eventId}
                            onClick={() => handleStatusChange(event)}
                          >
                            {updatingId === eventId
                              ? "Updating..."
                              : event.status === "published"
                                ? "Unpublish"
                                : "Publish"}
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {!loading && filteredEvents.length > 0 && (
          <div className="events-table-footer">
            Showing {filteredEvents.length} of {events.length} events
          </div>
        )}

      </section>
    </div>
  );
}

export default ManageEvents;
