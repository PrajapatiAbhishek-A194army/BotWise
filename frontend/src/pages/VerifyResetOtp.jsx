
import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion } from "motion/react";

import logo from "../assets/Teal AI Chat Bubble Emblem.png";
import api from "../services/api";

function VerifyResetOtp() {
  const navigate = useNavigate();
  const location = useLocation();

  // Email is passed from the ForgotPassword page.
  const email = location.state?.email || "";

  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [countdown, setCountdown] = useState(60);

  // Prevent access when the user opens this page directly.
  useEffect(() => {
    if (!email) {
      navigate("/company/forgot-password", { replace: true });
    }
  }, [email, navigate]);

  // Manage the resend OTP countdown.
  useEffect(() => {
    if (countdown <= 0) return;

    const timer = setTimeout(() => {
      setCountdown((previous) => previous - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [countdown]);

  const handleOtpChange = (value) => {
    setOtp(value.replace(/\D/g, "").slice(0, 6));
    setError("");
  };

  const handleVerifyOtp = async (event) => {
    event.preventDefault();

    if (otp.length !== 6) {
      setError("Please enter the complete 6-digit OTP.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setNotice("");

      const response = await api.post("/auth/verify-reset-otp", {
        email: email.trim().toLowerCase(),
        otp,
      });

      const resetToken = response.data?.resetToken;

      if (!resetToken) {
        throw new Error("Reset token was not received. Please try again.");
      }

      navigate("/company/reset-password", {
        state: { resetToken },
      });
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.message ||
          "OTP verification failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    if (countdown > 0 || resending) return;

    try {
      setResending(true);
      setError("");
      setNotice("");

      await api.post("/auth/resend-reset-otp", {
        email: email.trim().toLowerCase(),
      });

      setNotice("A new OTP has been sent to your email.");
      setOtp("");
      setCountdown(60);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to resend OTP. Please try again."
      );
    } finally {
      setResending(false);
    }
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
            style={{ width: "54px", height: "54px", objectFit: "contain" }}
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
            Verify your email
          </h1>

          <p style={{ color: "#737D76", fontSize: "14px", lineHeight: 1.6 }}>
            Enter the 6-digit verification code sent to
            <br />
            <strong style={{ color: "#171D19" }}>{email}</strong>
          </p>
        </div>

        <form onSubmit={handleVerifyOtp}>
          <label
            htmlFor="otp"
            style={{
              display: "block",
              fontSize: "13px",
              fontWeight: 600,
              color: "#171D19",
              marginBottom: "9px",
            }}
          >
            Verification code
          </label>

          <input
            id="otp"
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={6}
            value={otp}
            onChange={(event) => handleOtpChange(event.target.value)}
            placeholder="Enter 6-digit OTP"
            disabled={loading}
            style={{
              width: "100%",
              boxSizing: "border-box",
              padding: "14px",
              border: `1px solid ${error ? "#C43D3D" : "#E3E9E5"}`,
              borderRadius: "8px",
              outline: "none",
              fontSize: "20px",
              letterSpacing: "8px",
              textAlign: "center",
              fontWeight: 600,
              fontFamily: "'Manrope Variable', sans-serif",
              color: "#171D19",
              background: "#FFFFFF",
            }}
          />

          {error && (
            <p style={{ color: "#C43D3D", fontSize: "13px", marginTop: "8px" }}>
              {error}
            </p>
          )}

          {notice && (
            <p style={{ color: "#087443", fontSize: "13px", marginTop: "8px" }}>
              {notice}
            </p>
          )}

          <button
            type="submit"
            disabled={loading || otp.length !== 6}
            style={{
              width: "100%",
              padding: "14px",
              marginTop: "22px",
              border: "none",
              borderRadius: "8px",
              background: "#087443",
              color: "#FFFFFF",
              fontSize: "14px",
              fontWeight: 600,
              cursor: loading || otp.length !== 6 ? "not-allowed" : "pointer",
              opacity: loading || otp.length !== 6 ? 0.65 : 1,
            }}
          >
            {loading ? "Verifying..." : "Verify OTP"}
          </button>
        </form>

        <div style={{ textAlign: "center", marginTop: "24px" }}>
          <p style={{ color: "#737D76", fontSize: "13px" }}>
            Didn't receive the code?
          </p>

          <button
            type="button"
            onClick={handleResendOtp}
            disabled={countdown > 0 || resending}
            style={{
              border: "none",
              background: "transparent",
              color: countdown > 0 || resending ? "#737D76" : "#087443",
              fontSize: "13px",
              fontWeight: 600,
              cursor: countdown > 0 || resending ? "not-allowed" : "pointer",
              marginTop: "5px",
            }}
          >
            {resending
              ? "Sending..."
              : countdown > 0
                ? `Resend OTP in ${countdown}s`
                : "Resend OTP"}
          </button>
        </div>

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

export default VerifyResetOtp;
