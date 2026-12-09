
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

function EventDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [event, setEvent] = useState(null);
  const [ticketCount, setTicketCount] = useState(1);
  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const fetchEvent = async () => {
    try {
      const response = await api.get(`/events/${id}`);
      const data = response.data.data || response.data.event || response.data;
      setEvent(data);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load event.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvent();
  }, [id]);

  const handleBooking = async () => {
    if (!localStorage.getItem("token")) {
      navigate("/login");
      return;
    }

    setError("");
    setMessage("");
    setBooking(true);

    try {
      await api.post("/bookings/create", {
        eventId: id,
        ticketCount: Number(ticketCount),
      });

      setMessage("Your tickets have been booked successfully!");
      await fetchEvent();
    } catch (err) {
      setError(err.response?.data?.message || "Booking failed.");
    } finally {
      setBooking(false);
    }
  };

  const formatDate = (date) => {
    if (!date) return "Date not specified";

    return new Date(date).toLocaleString("en-IN", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const price = Number(event?.ticketPrice || 0);
  const seats = Number(event?.availableSeats || 0);
  const quantity = Number(ticketCount);
  const total = price * quantity;
  const soldOut = seats <= 0;

  if (loading) {
    return (
      <div className="event-loading">
        <div className="loading-spinner"></div>
        <p>Loading event details...</p>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="event-not-found">
        <h2>Event unavailable</h2>
        <p>{error || "We couldn't find this event."}</p>
        <Link to="/events" className="professional-back-link">
          ← Explore Events
        </Link>
      </div>
    );
  }

  return (
    <main className="professional-event-page">
      <div className="event-page-container">

        <div className="event-breadcrumb">
          <Link to="/events">Events</Link>
          <span>/</span>
          <span>Event Details</span>
        </div>

        <div className="event-layout">

          {/* LEFT: EVENT INFORMATION */}
          <section className="event-main-content">

            <div className="event-hero">
              <div className="event-hero-overlay">
                <span className="event-category-tag">LIVE EVENT</span>
                <h1>{event.title}</h1>
                <p>
                  Discover an experience worth remembering.
                  Reserve your place today.
                </p>
              </div>
            </div>

            <div className="event-content-card">

              <div className="event-section-heading">
                <div>
                  <span className="event-eyebrow">ABOUT THE EVENT</span>
                  <h2>Event Overview</h2>
                </div>
                <span className={`event-availability ${soldOut ? "unavailable" : ""}`}>
                  <span className="availability-dot"></span>
                  {soldOut ? "Sold Out" : "Tickets Available"}
                </span>
              </div>

              <p className="event-long-description">
                {event.description ||
                  "Join us for this exciting event. Explore new experiences, connect with people and make memorable moments."}
              </p>

              <div className="event-information-grid">

                <div className="event-information-item">
                  <span className="event-information-icon">📅</span>
                  <div>
                    <span>Date & Time</span>
                    <strong>{formatDate(event.startDate)}</strong>
                  </div>
                </div>

                <div className="event-information-item">
                  <span className="event-information-icon">📍</span>
                  <div>
                    <span>Location</span>
                    <strong>{event.location || "Not specified"}</strong>
                  </div>
                </div>

                <div className="event-information-item">
                  <span className="event-information-icon">🎟️</span>
                  <div>
                    <span>Ticket Price</span>
                    <strong>₹{price.toLocaleString("en-IN")}</strong>
                  </div>
                </div>

                <div className="event-information-item">
                  <span className="event-information-icon">💺</span>
                  <div>
                    <span>Available Seats</span>
                    <strong>{seats} seats</strong>
                  </div>
                </div>

              </div>

            </div>

            <div className="event-help-card">
              <div className="event-help-icon">✦</div>
              <div>
                <h3>Make your next experience memorable</h3>
                <p>Secure your tickets before they sell out.</p>
              </div>
            </div>

          </section>

          {/* RIGHT: BOOKING CARD */}
          <aside className="event-booking-sidebar">

            <div className="professional-booking-card">

              <div className="booking-card-header">
                <span className="event-eyebrow">RESERVE YOUR PLACE</span>
                <h2>Book Your Tickets</h2>
                <p>Complete your reservation in a few simple steps.</p>
              </div>

              <div className="booking-price-display">
                <span>Ticket price</span>
                <h2>₹{price.toLocaleString("en-IN")}</h2>
                <small>per person</small>
              </div>

              {soldOut ? (
                <div className="professional-sold-out">
                  <h3>Tickets Sold Out</h3>
                  <p>Unfortunately, no seats are currently available.</p>
                </div>
              ) : (
                <>
                  <div className="ticket-quantity-section">
                    <label htmlFor="ticketCount">Number of Tickets</label>

                    <div className="ticket-quantity-control">
                      <button
                        type="button"
                        onClick={() => {
                          setTicketCount(Math.max(1, quantity - 1));
                          setError("");
                          setMessage("");
                        }}
                        disabled={quantity <= 1}
                      >
                        −
                      </button>

                      <input
                        id="ticketCount"
                        type="number"
                        min="1"
                        max={Math.min(10, seats)}
                        value={ticketCount}
                        onChange={(e) => {
                          setTicketCount(e.target.value);
                          setError("");
                          setMessage("");
                        }}
                      />

                      <button
                        type="button"
                        onClick={() => {
                          setTicketCount(Math.min(10, seats, quantity + 1));
                          setError("");
                          setMessage("");
                        }}
                        disabled={quantity >= Math.min(10, seats)}
                      >
                        +
                      </button>
                    </div>

                    <small>Maximum 10 tickets per booking.</small>
                  </div>

                  <div className="booking-price-breakdown">
                    <div>
                      <span>Ticket price</span>
                      <span>₹{price.toLocaleString("en-IN")}</span>
                    </div>
                    <div>
                      <span>Quantity</span>
                      <span>× {Number.isFinite(quantity) ? quantity : 0}</span>
                    </div>
                    <div className="booking-grand-total">
                      <strong>Total Amount</strong>
                      <strong>₹{total.toLocaleString("en-IN")}</strong>
                    </div>
                  </div>

                  <button
                    className="professional-book-button"
                    onClick={handleBooking}
                    disabled={
                      booking ||
                      !Number.isInteger(quantity) ||
                      quantity < 1 ||
                      quantity > 10 ||
                      quantity > seats
                    }
                  >
                    {booking ? "Processing Booking..." : "Book Tickets →"}
                  </button>

                  <p className="booking-secure-note">
                    ✓ Your booking is processed securely.
                  </p>
                </>
              )}

              {message && (
                <div className="professional-success-message">
                  ✓ {message}
                </div>
              )}

              {error && (
                <div className="professional-error-message">
                  {error}
                </div>
              )}

              <button
                className="view-bookings-link"
                onClick={() => navigate("/my-bookings")}
              >
                View My Bookings
              </button>

            </div>

            <Link to="/events" className="professional-back-link">
              ← Back to all events
            </Link>

          </aside>

        </div>
      </div>
    </main>
  );
}

export default EventDetails;
