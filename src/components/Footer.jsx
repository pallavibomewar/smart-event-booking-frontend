
import { useLocation } from "react-router-dom";

function Footer() {
  const location = useLocation();

  // Hide public footer on Admin and Organizer pages
if (
  location.pathname.startsWith("/admin") ||
  location.pathname.startsWith("/organizer") ||
  location.pathname.startsWith("/user") ||
  location.pathname === "/my-bookings"
) {
  return null;
}
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-brand">
          <h2>
            <span>✦</span> EventBook
          </h2>

          <p>
            Discover exciting events, book your tickets, and create
            unforgettable experiences.
          </p>
        </div>

        <div className="footer-divider"></div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} EventBook. All rights reserved.
          </span>

          <span className="footer-tagline">
            Made for memorable experiences.
          </span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
