
import { useEffect, useMemo, useState } from "react";
import api from "../../services/api";

function ManageBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const fetchBookings = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/bookings/admin/all");
      setBookings(response.data.data || []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to load bookings."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const confirmedCount = bookings.filter(
    (booking) => booking.bookingStatus === "confirmed"
  ).length;

  const cancelledCount = bookings.filter(
    (booking) => booking.bookingStatus === "cancelled"
  ).length;

  const totalBookingValue = bookings
    .filter((booking) => booking.bookingStatus === "confirmed")
    .reduce(
      (total, booking) =>
        total + Number(booking.totalAmount || 0),
      0
    );

  const filteredBookings = useMemo(() => {
    return bookings.filter((booking) => {
      const userName = booking.userId?.name || "";
      const userEmail = booking.userId?.email || "";
      const eventTitle =
        booking.eventId?.title || booking.eventTitle || "";

      const searchMatch = `${userName} ${userEmail} ${eventTitle}`
        .toLowerCase()
        .includes(search.toLowerCase());

      const statusMatch =
        statusFilter === "all" ||
        booking.bookingStatus === statusFilter;

      return searchMatch && statusMatch;
    });
  }, [bookings, search, statusFilter]);

  const formatDate = (date) => {
    if (!date) return "—";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const formatAmount = (amount) =>
    `₹${Number(amount || 0).toLocaleString("en-IN")}`;

  return (
    <div className="dashboard-page">

      {/* Page Header */}
      <div className="dashboard-header">
        <div>
          <span className="section-label">
            BOOKING MANAGEMENT
          </span>

          <h1>Manage Bookings</h1>

          <p>
            View, monitor and track all customer event bookings
            across EventBook.
          </p>
        </div>

        <button
          type="button"
          className="dashboard-role"
          onClick={fetchBookings}
          disabled={loading}
        >
          ↻ Refresh Bookings
        </button>
      </div>

      {/* Booking Statistics */}
      <div className="dashboard-stats">

        <div className="dashboard-stat-card">
          <span className="stat-icon">🎟️</span>
          <p>Total Bookings</p>
          <h3>{bookings.length}</h3>
          <span>All customer bookings</span>
        </div>

        <div className="dashboard-stat-card">
          <span className="stat-icon">✓</span>
          <p>Confirmed Bookings</p>
          <h3>{confirmedCount}</h3>
          <span>Successfully confirmed</span>
        </div>

        <div className="dashboard-stat-card">
          <span className="stat-icon">✕</span>
          <p>Cancelled Bookings</p>
          <h3>{cancelledCount}</h3>
          <span>Cancelled registrations</span>
        </div>

        <div className="dashboard-stat-card">
          <span className="stat-icon">💰</span>
          <p>Booking Value</p>
          <h3>{formatAmount(totalBookingValue)}</h3>
          <span>Value of confirmed bookings</span>
        </div>

      </div>

      {/* Booking Management */}
      <div className="dashboard-section">

        <div className="dashboard-section-heading">
          <div>
            <h2>All Bookings</h2>
            <p>
              Search and monitor customer bookings and their status.
            </p>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="manage-bookings-filters">

          <input
            type="text"
            placeholder="Search customer or event..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">All Status</option>
            <option value="confirmed">Confirmed</option>
            <option value="cancelled">Cancelled</option>
          </select>

        </div>

        <p className="events-result-count">
          Showing {filteredBookings.length} of {bookings.length} bookings
        </p>

        {/* Error Message */}
        {error && (
          <div className="event-error-message">
            <span>!</span> {error}
          </div>
        )}

        {/* Loading, Empty and Table States */}
        {loading ? (
          <div className="manage-events-loading">
            <div className="events-loader"></div>
            <p>Loading bookings...</p>
          </div>
        ) : filteredBookings.length === 0 ? (
          <div className="manage-events-empty">
            <div className="empty-event-icon">🎟️</div>

            <h3>No bookings found</h3>

            <p>
              {bookings.length === 0
                ? "There are no customer bookings available yet."
                : "No bookings match your search or selected status filter."}
            </p>
          </div>
        ) : (
          <div className="manage-bookings-table-wrapper">

            <table className="manage-bookings-table">
              <thead>
                <tr>
                  <th>CUSTOMER</th>
                  <th>EVENT</th>
                  <th>TICKETS</th>
                  <th>AMOUNT</th>
                  <th>BOOKING DATE</th>
                  <th>STATUS</th>
                </tr>
              </thead>

              <tbody>
                {filteredBookings.map((booking) => (
                  <tr key={booking._id}>

                    <td>
                      <div className="event-table-name">
                        <strong>
                          {booking.userId?.name || "Unknown User"}
                        </strong>

                        <small>
                          {booking.userId?.email || "—"}
                        </small>
                      </div>
                    </td>

                    <td>
                      <div className="event-table-name">
                        <strong>
                          {booking.eventId?.title ||
                            booking.eventTitle ||
                            "Unknown Event"}
                        </strong>

                        <small>
                          {booking.eventId?.location || "—"}
                        </small>
                      </div>
                    </td>

                    <td>
                      <span className="event-capacity">
                        {booking.ticketCount || 0}
                        <small> tickets</small>
                      </span>
                    </td>

                    <td>
                      <strong className="event-price">
                        {formatAmount(booking.totalAmount)}
                      </strong>
                    </td>

                    <td>
                      <span className="event-date">
                        {formatDate(booking.bookingDate)}
                      </span>
                    </td>

                    <td>
                      <span
                        className={`manage-bookings-status ${
                          booking.bookingStatus
                        }`}
                      >
                        {booking.bookingStatus}
                      </span>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>

          </div>
        )}

        {!loading && filteredBookings.length > 0 && (
          <div className="manage-events-table-footer">
            <span>
              Showing {filteredBookings.length} booking(s)
            </span>

            <span>EventBook Admin Workspace</span>
          </div>
        )}

      </div>
    </div>
  );
}

export default ManageBookings;
