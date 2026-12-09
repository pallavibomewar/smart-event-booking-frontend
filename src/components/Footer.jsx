
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <h2>✦ EventBook</h2>
        <p>
          Discover exciting events, book your tickets, and create
          unforgettable experiences.
        </p>
        <span>
          © {new Date().getFullYear()} EventBook. All rights reserved.
        </span>
      </div>
    </footer>
  );
}

export default Footer;
