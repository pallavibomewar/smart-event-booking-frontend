
import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

function ResetPassword() {
  const { token } = useParams();
  const navigate = useNavigate();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const passwordStrength =
    password.length === 0
      ? ""
      : password.length < 6
      ? "Weak"
      : password.length < 10
      ? "Medium"
      : "Strong";

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setMessage("");

    if (password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const response = await api.post(
        `/auth/reset-password/${token}`,
        { password }
      );

      setMessage(
        response.data.message || "Your password has been updated successfully."
      );

      setTimeout(() => {
        navigate("/login");
      }, 2000);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to reset password. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-container reset-container">
      <div className="auth-card reset-card">

        <Link to="/login" className="auth-back-link">
          ← Back to Sign In
        </Link>

        <div className="reset-icon">
          <span>🔐</span>
        </div>

        <div className="auth-heading">
          <span className="section-label">
            ACCOUNT SECURITY
          </span>

          <h1>Create New Password</h1>

          <p>
            Set a new password for your EventBook account.
            Choose a strong password to keep your account protected.
          </p>
        </div>

        {message && (
          <div className="success-message">
            ✓ {message}
          </div>
        )}

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>

          <div className="form-group">
            <label htmlFor="new-password">
              New Password
            </label>

            <div className="password-input-wrapper">
              <input
                id="new-password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter new password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError("");
                  setMessage("");
                }}
                autoComplete="new-password"
                minLength={6}
                required
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            {password && (
              <div className="password-strength-wrapper">
                <div className="password-strength-track">
                  <div
                    className={`password-strength-bar ${passwordStrength.toLowerCase()}`}
                  ></div>
                </div>

                <p className={`password-strength ${passwordStrength.toLowerCase()}`}>
                  Password strength: {passwordStrength}
                </p>
              </div>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="confirm-password">
              Confirm New Password
            </label>

            <div className="password-input-wrapper">
              <input
                id="confirm-password"
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Re-enter your new password"
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                  setError("");
                }}
                autoComplete="new-password"
                minLength={6}
                required
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() =>
                  setShowConfirmPassword(!showConfirmPassword)
                }
              >
                {showConfirmPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          <div className="reset-password-guidelines">
            <span>🛡️</span>
            <div>
              <strong>Password requirements</strong>
              <p>Use at least 6 characters for your new password.</p>
            </div>
          </div>

          <button
            type="submit"
            className="login-submit-button"
            disabled={loading || Boolean(message)}
          >
            {loading ? "Updating Password..." : "Update Password →"}
          </button>

        </form>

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

export default ResetPassword;
