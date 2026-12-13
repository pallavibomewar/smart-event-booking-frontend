
import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");
    setLoading(true);

    try {
      const response = await api.post("/auth/forgot-password", {
        email: email.trim(),
      });

      setMessage(
        response.data.message ||
        "If your email is registered, password reset instructions will be sent."
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to process your request. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-container forgot-container">
      <div className="auth-card forgot-card">

        <Link to="/login" className="auth-back-link">
          ← Back to Sign In
        </Link>

        <div className="forgot-icon">
          <span>🔐</span>
        </div>

        <div className="auth-heading">
          <span className="section-label">
            ACCOUNT RECOVERY
          </span>

          <h1>Forgot Password?</h1>

          <p>
            No worries! Enter the email address associated
            with your account. We'll help you get back in.
          </p>
        </div>

        {message && (
          <div className="success-message">
            <span>✓</span> {message}
          </div>
        )}

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>

          <div className="form-group">
            <label htmlFor="forgot-email">
              Email Address
            </label>

            <input
              id="forgot-email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError("");
                setMessage("");
              }}
              autoComplete="email"
              required
            />
          </div>

          <button
            type="submit"
            className="login-submit-button"
            disabled={loading || !email.trim()}
          >
            {loading ? (
              "Sending Reset Link..."
            ) : (
              "Send Password Reset Link →"
            )}
          </button>

        </form>

        <div className="forgot-security-note">
          <span>🛡️</span>
          <p>
            Your account security matters. Password reset
            links are intended only for the registered email.
          </p>
        </div>

        <div className="auth-link">
          Remember your password?{" "}
          <Link to="/login">Sign In</Link>
        </div>

        <div className="forgot-footer">
          © 2026 EventBook. All rights reserved.
        </div>

      </div>
    </main>
  );
}

export default ForgotPassword;
