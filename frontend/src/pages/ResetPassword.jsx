
import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion } from "motion/react";

import logo from "../assets/Teal AI Chat Bubble Emblem.png";
import api from "../services/api";

function ResetPassword() {
  const navigate = useNavigate();
  const location = useLocation();

  // Received from the OTP verification page.
  const resetToken = location.state?.resetToken || "";

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Prevent direct access without a valid reset token.
  useEffect(() => {
    if (!resetToken) {
      navigate("/company/forgot-password", { replace: true });
    }
  }, [resetToken, navigate]);

  const handleResetPassword = async (event) => {
    event.preventDefault();
    setError("");

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (new TextEncoder().encode(password).length > 72) {
      setError("Password must not exceed 72 bytes.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      await api.post("/auth/reset-password", {
        resetToken,
        newPassword: password,
      });

      // Return to login after a successful password reset.
      navigate("/company/login", {
        replace: true,
        state: {
          notice: "Your password has been reset successfully. Please log in with your new password.",
        },
      });
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to reset your password. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    width: "100%",
    boxSizing: "border-box",
    padding: "13px 14px",
    border: "1px solid #E3E9E5",
    borderRadius: "8px",
    outline: "none",
    fontSize: "14px",
    color: "#171D19",
    background: "#FFFFFF",
    fontFamily: "'Inter Variable', sans-serif",
  };

  const labelStyle = {
    display: "block",
    fontSize: "13px",
    fontWeight: 600,
    color: "#171D19",
    marginBottom: "9px",
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#F7F9F8",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "24px",
        fontFamily: "'Inter Variable', sans-serif",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        style={{
          width: "100%",
          maxWidth: "430px",
          background: "#FFFFFF",
          padding: "40px",
          borderRadius: "16px",
          border: "1px solid #E3E9E5",
          boxShadow: "0 12px 40px rgba(23, 29, 25, 0.06)",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: "30px" }}>
          <img
            src={logo}
            alt="BotWise"
            style={{
              width: "54px",
              height: "54px",
              objectFit: "contain",
            }}
          />

          <h1
            style={{
              fontFamily: "'Manrope Variable', sans-serif",
              fontSize: "27px",
              fontWeight: 700,
              color: "#171D19",
              margin: "16px 0 8px",
            }}
          >
            Create new password
          </h1>

          <p
            style={{
              color: "#737D76",
              fontSize: "14px",
              lineHeight: 1.6,
            }}
          >
            Choose a strong password for your BotWise account.
          </p>
        </div>

        <form onSubmit={handleResetPassword}>
          {/* New password */}
          <div style={{ marginBottom: "20px" }}>
            <label htmlFor="newPassword" style={labelStyle}>
              New password
            </label>

            <div style={{ position: "relative" }}>
              <input
                id="newPassword"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value);
                  setError("");
                }}
                placeholder="Enter new password"
                autoComplete="new-password"
                disabled={loading}
                style={{
                  ...inputStyle,
                  paddingRight: "65px",
                }}
              />

              <button
                type="button"
                onClick={() => setShowPassword((previous) => !previous)}
                style={{
                  position: "absolute",
                  right: "12px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  border: "none",
                  background: "transparent",
                  color: "#087443",
                  fontSize: "12px",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            <p
              style={{
                fontSize: "12px",
                color: "#737D76",
                marginTop: "7px",
              }}
            >
              Minimum 8 characters. Maximum 72 bytes.
            </p>
          </div>

          {/* Confirm password */}
          <div style={{ marginBottom: "20px" }}>
            <label htmlFor="confirmPassword" style={labelStyle}>
              Confirm new password
            </label>

            <div style={{ position: "relative" }}>
              <input
                id="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={(event) => {
                  setConfirmPassword(event.target.value);
                  setError("");
                }}
                placeholder="Confirm new password"
                autoComplete="new-password"
                disabled={loading}
                style={{
                  ...inputStyle,
                  paddingRight: "65px",
                }}
              />

              <button
                type="button"
                onClick={() =>
                  setShowConfirmPassword((previous) => !previous)
                }
                style={{
                  position: "absolute",
                  right: "12px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  border: "none",
                  background: "transparent",
                  color: "#087443",
                  fontSize: "12px",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                {showConfirmPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          {error && (
            <p
              role="alert"
              style={{
                color: "#C43D3D",
                fontSize: "13px",
                marginBottom: "14px",
              }}
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading || !password || !confirmPassword}
            style={{
              width: "100%",
              padding: "14px",
              border: "none",
              borderRadius: "8px",
              background: "#087443",
              color: "#FFFFFF",
              fontSize: "14px",
              fontWeight: 600,
              cursor:
                loading || !password || !confirmPassword
                  ? "not-allowed"
                  : "pointer",
              opacity:
                loading || !password || !confirmPassword ? 0.65 : 1,
            }}
          >
            {loading ? "Resetting password..." : "Reset password"}
          </button>
        </form>

        <div style={{ textAlign: "center", marginTop: "24px" }}>
          <Link
            to="/company/login"
            style={{
              color: "#087443",
              textDecoration: "none",
              fontSize: "13px",
              fontWeight: 600,
            }}
          >
            Back to login
          </Link>
        </div>
      </motion.div>
    </div>
  );
}

export default ResetPassword;
