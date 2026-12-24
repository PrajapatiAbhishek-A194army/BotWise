import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import logo from "../assets/Teal AI Chat Bubble Emblem.png";
import api from "../services/api.js";

// Uses the existing BotWise color palette.
const colors = {
  background: "#F7F9F8",
  surface: "#FFFFFF",
  text: "#171D19",
  muted: "#737D76",
  border: "#E3E9E5",
  green: "#087443",
  greenHover: "#06643A",
  lightGreen: "#EAF5EE",
  error: "#C43D3D",
};

const inputStyle = {
  width: "100%",
  height: "47px",
  padding: "0 13px",
  border: `1px solid ${colors.border}`,
  borderRadius: "7px",
  background: "#FFFFFF",
  color: colors.text,
  fontSize: "14px",
  outline: "none",
  fontFamily: "'Inter Variable', sans-serif",
  boxSizing: "border-box",
};

const labelStyle = {
  display: "block",
  marginBottom: "8px",
  color: "#303B34",
  fontSize: "13px",
  fontWeight: 600,
};

function ForgotPassword() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [otpRequestSubmitted, setOtpRequestSubmitted] = useState(false);
  // Validates the email before sending the request.
  const validateEmail = () => {
    if (!email.trim()) {
      setError("Enter your email address.");
      return false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Enter a valid email address.");
      return false;
    }

    setError("");
    return true;
  };

  // Requests a password-reset OTP from the backend.
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateEmail() || isLoading) return;

    setIsLoading(true);
    setNotice("");
    setOtpRequestSubmitted(false);

    try {
      await api.post("/auth/forgot-password", {
        email: email.trim().toLowerCase(),
      });

      setNotice(
        "If an account exists with this email address, we've sent a 6-digit verification code. Please check your inbox and spam folder.",
      );

      // Wait for the user to click Continue.
      setOtpRequestSubmitted(true);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to process your request. Please try again.",
      );
    } finally {
      setIsLoading(false);
    }
  };
  const buttonStyle = {
    width: "100%",
    height: "47px",
    border: "none",
    borderRadius: "7px",
    background: colors.green,
    color: "#FFFFFF",
    fontSize: "14px",
    fontWeight: 600,
    cursor: "pointer",
    fontFamily: "'Inter Variable', sans-serif",
    transition: "background 160ms ease",
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: colors.background,
        color: colors.text,
        fontFamily: "'Inter Variable', sans-serif",
        padding: "25px 20px 40px",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Header */}
      <header
        style={{
          width: "100%",
          maxWidth: "1120px",
          margin: "0 auto",
        }}
      >
        <Link
          to="/"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "9px",
            color: colors.text,
            textDecoration: "none",
            width: "fit-content",
          }}
        >
          <img
            src={logo}
            alt="BotWise"
            style={{
              width: "35px",
              height: "35px",
              objectFit: "contain",
            }}
          />

          <span
            style={{
              fontFamily: "'Manrope Variable', sans-serif",
              fontSize: "21px",
              fontWeight: 800,
              letterSpacing: "-0.8px",
            }}
          >
            Bot<span style={{ color: colors.green }}>Wise</span>
          </span>
        </Link>
      </header>

      {/* Forgot Password Form */}
      <div
        style={{
          flex: 1,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: "55px 0",
        }}
      >
        <motion.main
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          style={{
            width: "100%",
            maxWidth: "410px",
          }}
        >
          <div style={{ marginBottom: "28px" }}>
            <p
              style={{
                margin: "0 0 11px",
                color: colors.green,
                fontSize: "12px",
                fontWeight: 700,
                letterSpacing: "1.2px",
              }}
            >
              ACCOUNT RECOVERY
            </p>

            <h1
              style={{
                margin: 0,
                fontFamily: "'Manrope Variable', sans-serif",
                fontSize: "clamp(28px, 5vw, 34px)",
                lineHeight: 1.2,
                letterSpacing: "-1.2px",
                fontWeight: 750,
              }}
            >
              Forgot your password?
            </h1>

            <p
              style={{
                margin: "11px 0 0",
                color: colors.muted,
                fontSize: "14px",
                lineHeight: 1.7,
              }}
            >
              Enter your registered work email address. We'll send you a
              verification code to reset your password.
            </p>
          </div>

          <div
            style={{
              background: colors.surface,
              border: `1px solid ${colors.border}`,
              borderRadius: "10px",
              padding: "28px",
              boxShadow: "0 8px 30px rgba(20, 45, 30, 0.035)",
            }}
          >
            <form onSubmit={handleSubmit} noValidate>
              <div style={{ marginBottom: "22px" }}>
                <label htmlFor="email" style={labelStyle}>
                  Work email
                </label>

                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError("");
                    setNotice("");
                    setOtpRequestSubmitted(false);
                  }}
                  placeholder="you@company.com"
                  autoComplete="email"
                  maxLength={254}
                  disabled={isLoading}
                  style={{
                    ...inputStyle,
                    borderColor: error ? colors.error : colors.border,
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = colors.green;
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = error
                      ? colors.error
                      : colors.border;
                  }}
                />

                {error && (
                  <p
                    style={{
                      color: colors.error,
                      fontSize: "12px",
                      margin: "6px 0 0",
                    }}
                  >
                    {error}
                  </p>
                )}
              </div>

              {!otpRequestSubmitted ? (
                <button
                  type="submit"
                  disabled={isLoading}
                  style={{
                    ...buttonStyle,
                    opacity: isLoading ? 0.7 : 1,
                    cursor: isLoading ? "not-allowed" : "pointer",
                  }}
                >
                  {isLoading ? "Sending OTP..." : "Send verification code"}
                  {!isLoading && <span style={{ marginLeft: "7px" }}>→</span>}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() =>
                    navigate("/company/verify-reset-otp", {
                      state: { email: email.trim().toLowerCase() },
                    })
                  }
                  style={buttonStyle}
                >
                  Continue to verification →
                </button>
              )}

              {notice && (
                <p
                  role="status"
                  aria-live="polite"
                  style={{
                    margin: "16px 0 0",
                    padding: "12px",
                    borderRadius: "7px",
                    background: colors.lightGreen,
                    color: colors.green,
                    fontSize: "12px",
                    lineHeight: 1.6,
                  }}
                >
                  {notice}
                </p>
              )}
            </form>
          </div>

          <div
            style={{
              textAlign: "center",
              marginTop: "22px",
              fontSize: "13px",
            }}
          >
            <button
              type="button"
              onClick={() => navigate("/company/login")}
              style={{
                border: "none",
                background: "transparent",
                color: colors.green,
                fontSize: "13px",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              ← Back to login
            </button>
          </div>
        </motion.main>
      </div>

      <footer
        style={{
          textAlign: "center",
          color: "#929B95",
          fontSize: "11px",
        }}
      >
        © {new Date().getFullYear()} BotWise. All rights reserved.
      </footer>
    </div>
  );
}

export default ForgotPassword;
