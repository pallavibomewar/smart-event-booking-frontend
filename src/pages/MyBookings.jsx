
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [cancellingId, setCancellingId] = useState(null);

  const fetchBookings = async () => {
    try {
      const response = await api.get("/bookings/my-bookings");

      const bookingList = Array.isArray(response.data)
        ? response.data
        : response.data.data || response.data.bookings || [];

      setBookings(bookingList);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load bookings.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleCancel = async (bookingId) => {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this booking?"
    );

    if (!confirmed) return;

    setError("");
    setMessage("");
    setCancellingId(bookingId);

    try {
      const response = await api.patch(
        `/bookings/${bookingId}/cancel`
      );

      setMessage(response.data.message || "Booking cancelled successfully.");

      await fetchBookings();
    } catch (err) {
      setError(err.response?.data?.message || "Cancellation failed.");
    } finally {
      setCancellingId(null);
    }
  };

  if (loading) return <h2 className="page-message">Loading bookings...</h2>;

  return (
    <div className="container my-bookings-container">
<div className="bookings-heading">
  <span className="section-label">YOUR ACTIVITY</span>
  <h1 className="page-title">My Bookings</h1>
  <p className="page-subtitle">
    Manage your event tickets and keep track of your reservations.
  </p>
</div>
      {message && <p className="success-message">{message}</p>}
      {error && <p className="error-message">{error}</p>}

      {bookings.length === 0 ? (
        <div className="empty-state">
          <h2>No bookings found</h2>
          <p>You haven't booked any events yet.</p>
          <Link to="/events" className="primary-link">
            Explore Events
          </Link>
        </div>
      ) : (
        <div className="booking-grid">
          {bookings.map((booking) => {
            const bookingId = booking._id;
            const status = booking.status || booking.bookingStatus;

            return (
            <div className="booking-card my-booking-card" key={bookingId}>
                    <h2>
                  {booking.eventTitle ||
                    booking.event?.title ||
                    "Event Booking"}
                </h2>

                <p>
                  <strong>Tickets:</strong>{" "}
                  {booking.ticketCount ?? booking.numberOfTickets ?? "-"}
                </p>

                <p>
                  <strong>Amount:</strong> ₹
                  {booking.totalAmount ?? booking.totalPrice ?? "-"}
                </p>

                <p className="booking-status-row">
                <strong>Booking Status:</strong>
                <span className={`booking-status ${status?.toLowerCase() || "unknown"}`}>
                    {status || "Unknown"}
                </span>
                </p>
                <p>
                  <strong>Booking Date:</strong>{" "}
                  {booking.createdAt
                    ? new Date(booking.createdAt).toLocaleString()
                    : "-"}
                </p>

                {status?.toLowerCase() === "confirmed" && (
                  <button
                    className="cancel-button"
                    onClick={() => handleCancel(bookingId)}
                    disabled={cancellingId === bookingId}
                  >
                    {cancellingId === bookingId
                      ? "Cancelling..."
                      : "Cancel Booking"}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default MyBookings;
