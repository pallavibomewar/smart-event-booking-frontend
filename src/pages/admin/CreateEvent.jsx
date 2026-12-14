
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../services/api";

function CreateEvent() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const eventsPath =
    user?.role === "Organizer"
      ? "/organizer/my-events"
      : "/admin/events";

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    location: "",
    startDate: "",
    endDate: "",
    capacity: "",
    ticketPrice: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (new Date(formData.endDate) <= new Date(formData.startDate)) {
      setError("End date must be after start date.");
      return;
    }

    try {
      setLoading(true);

      const payload = {
        ...formData,
        startDate: new Date(formData.startDate).toISOString(),
        endDate: new Date(formData.endDate).toISOString(),
        capacity: Number(formData.capacity),
        ticketPrice: Number(formData.ticketPrice),
      };

      await api.post("/events", payload);

      navigate(eventsPath, {
        state: { message: "Event created successfully." },
      });
    } catch (err) {
      const details = err.response?.data?.errors;

      setError(
        details?.length
          ? details
              .map((item) => `${item.field}: ${item.message}`)
              .join(", ")
          : err.response?.data?.message || "Unable to create event."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-event-page">
      <div className="create-event-header">
        <div>
          <span className="manage-events-label">EVENT MANAGEMENT</span>
          <h1>Create New Event</h1>
          <p>Set up your event by providing the information below.</p>
        </div>

        <Link to={eventsPath} className="create-event-back">
          ← Back to Events
        </Link>
      </div>

      {error && (
        <div className="event-error-message">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="create-event-form">
        <div className="create-event-section">
          <div className="create-event-section-heading">
            <div className="create-event-section-icon">01</div>
            <div>
              <h2>Basic Information</h2>
              <p>Provide the main details of your event.</p>
            </div>
          </div>

          <div className="event-form-group">
            <label htmlFor="title">Event Title *</label>
            <input
              id="title"
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              maxLength={150}
              required
              placeholder="e.g. MERN Stack Developer Workshop"
            />
          </div>

          <div className="event-form-group">
            <label htmlFor="description">Event Description</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              maxLength={5000}
              rows={5}
              placeholder="Write a detailed description about your event..."
            />
            <span className="event-form-hint">
              Maximum 5000 characters.
            </span>
          </div>

          <div className="event-form-group">
            <label htmlFor="location">Event Location *</label>
            <input
              id="location"
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              maxLength={300}
              required
              placeholder="Enter venue or event location"
            />
          </div>
        </div>

        <div className="create-event-section">
          <div className="create-event-section-heading">
            <div className="create-event-section-icon">02</div>
            <div>
              <h2>Schedule</h2>
              <p>Choose when your event will take place.</p>
            </div>
          </div>

          <div className="event-form-row">
            <div className="event-form-group">
              <label htmlFor="startDate">Start Date & Time *</label>
              <input
                id="startDate"
                type="datetime-local"
                name="startDate"
                value={formData.startDate}
                onChange={handleChange}
                required
              />
            </div>

            <div className="event-form-group">
              <label htmlFor="endDate">End Date & Time *</label>
              <input
                id="endDate"
                type="datetime-local"
                name="endDate"
                value={formData.endDate}
                onChange={handleChange}
                min={formData.startDate || undefined}
                required
              />
            </div>
          </div>
        </div>

        <div className="create-event-section">
          <div className="create-event-section-heading">
            <div className="create-event-section-icon">03</div>
            <div>
              <h2>Ticket Information</h2>
              <p>Configure the available seats and ticket price.</p>
            </div>
          </div>

          <div className="event-form-row">
            <div className="event-form-group">
              <label htmlFor="capacity">Total Capacity *</label>
              <input
                id="capacity"
                type="number"
                name="capacity"
                value={formData.capacity}
                onChange={handleChange}
                min="1"
                step="1"
                required
                placeholder="e.g. 100"
              />
              <span className="event-form-hint">
                Maximum number of attendees.
              </span>
            </div>

            <div className="event-form-group">
              <label htmlFor="ticketPrice">Ticket Price (₹) *</label>
              <input
                id="ticketPrice"
                type="number"
                name="ticketPrice"
                value={formData.ticketPrice}
                onChange={handleChange}
                min="0"
                step="any"
                required
                placeholder="e.g. 499"
              />
              <span className="event-form-hint">
                Enter 0 for a free event.
              </span>
            </div>
          </div>
        </div>

        <div className="create-event-form-footer">
          <p>Fields marked with * are required.</p>

          <div className="event-form-actions">
            <Link to={eventsPath} className="event-cancel-button">
              Cancel
            </Link>

            <button
              type="submit"
              className="event-submit-button"
              disabled={loading}
            >
              {loading ? "Creating Event..." : "Create Event"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

export default CreateEvent;

    


         
