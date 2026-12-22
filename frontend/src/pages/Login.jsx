import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import logo from "../assets/Teal AI Chat Bubble Emblem.png";
import useAuthStore from "../store/authStore";
import { useNavigate } from "react-router-dom";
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

function Login() {
  const login = useAuthStore((state) => state.login);
  const isLoading = useAuthStore((state) => state.isLoading);

  const [noticeType, setNoticeType] = useState("success");
  const [form, setForm] = useState({
    email: "",
    password: "",
  });
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [errors, setErrors] = useState({});
  const [notice, setNotice] = useState("");

  const updateField = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));

    setNotice("");
  };

  const validateForm = () => {
    const nextErrors = {};

    if (!form.email.trim()) {
      nextErrors.email = "Enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = "Enter a valid email address.";
    }

    if (!form.password) {
      nextErrors.password = "Enter your password.";
    }

    setErrors(nextErrors);

    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm() || isLoading) return;

    setNotice("");
    setNoticeType("success");

    const result = await login({
      email: form.email.trim(),
      password: form.password,
    });

    // Successful login
    if (result.success) {
      navigate("/dashboard", { replace: true });
      return;
    }

    // Company registration pending approval
    if (result.loginStatus === "PENDING_APPROVAL") {
      setNotice(
        result.message || "Your company registration is awaiting approval.",
      );
      setNoticeType("warning");
      return;
    }

    // Company registration rejected
    if (result.loginStatus === "REJECTED") {
      const rejectionMessage = result.registrationRemark
        ? `${result.message} Reason: ${result.registrationRemark}`
        : result.message;

      setNotice(rejectionMessage);
      setNoticeType("error");
      return;
    }

    // Other login errors
    setNotice(result.message || "Login failed. Please try again.");
    setNoticeType("error");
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
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "15px",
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
        <p
          style={{
            textAlign: "center",
            margin: "22px 0 0",
            color: colors.muted,
            fontSize: "12px",
            lineHeight: 1.7,
          }}
        >
          Need a BotWise company account?{" "}
          <Link
            to="/company/register"
            style={{
              color: colors.green,
              textDecoration: "none",
              fontWeight: 600,
            }}
          >
            Register your company
          </Link>
        </p>
      </header>

      {/* Login form */}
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
              BOTWISE WORKSPACE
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
              Welcome back
            </h1>

            <p
              style={{
                margin: "11px 0 0",
                color: colors.muted,
                fontSize: "14px",
                lineHeight: 1.7,
              }}
            >
              Sign in to continue to your BotWise workspace.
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
              {/* Email */}
              <div style={{ marginBottom: "20px" }}>
                <label htmlFor="email" style={labelStyle}>
                  Work email
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={updateField}
                  placeholder="you@company.com"
                  autoComplete="username"
                  maxLength={254}
                  style={{
                    ...inputStyle,
                    borderColor: errors.email ? colors.error : colors.border,
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = colors.green;
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = errors.email
                      ? colors.error
                      : colors.border;  
                  }}
                />

                {errors.email && (
                  <p
                    style={{
                      color: colors.error,
                      fontSize: "12px",
                      margin: "6px 0 0",
                    }}
                  >
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Password */}
              <div style={{ marginBottom: "17px" }}>
                <label htmlFor="password" style={labelStyle}>
                  Password
                </label>

                <div style={{ position: "relative" }}>
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    value={form.password}
                    onChange={updateField}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    style={{
                      ...inputStyle,
                      paddingRight: "65px",
                      borderColor: errors.password
                        ? colors.error
                        : colors.border,
                    }}
                    onFocus={(e) => {
                      e.currentTarget.style.borderColor = colors.green;
                    }}
                    onBlur={(e) => {
                      e.currentTarget.style.borderColor = errors.password
                        ? colors.error
                        : colors.border;
                    }}
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    style={{
                      position: "absolute",
                      right: "12px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      border: "none",
                      background: "transparent",
                      color: colors.muted,
                      fontSize: "12px",
                      fontWeight: 600,
                      cursor: "pointer",
                    }}
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>

                {errors.password && (
                  <p
                    style={{
                      color: colors.error,
                      fontSize: "12px",
                      margin: "6px 0 0",
                    }}
                  >
                    {errors.password}
                  </p>
                )}
              </div>

              {/* Remember me and forgot password */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  gap: "12px",
                  marginBottom: "24px",
                }}
              >
                <label
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    color: "#59645D",
                    fontSize: "12px",
                    cursor: "pointer",
                  }}
                >
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    style={{
                      accentColor: colors.green,
                      width: "14px",
                      height: "14px",
                      cursor: "pointer",
                    }}
                  />
                  Remember me
                </label>

                <button
                  type="button"
                  onClick={() =>
                    setNotice(
                      "Password recovery will be available when the recovery flow is implemented.",
                    )
                  }
                  style={{
                    padding: 0,
                    border: "none",
                    background: "transparent",
                    color: colors.green,
                    fontSize: "12px",
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  Forgot password?
                </button>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={isLoading}
                style={{
                  ...buttonStyle,
                  opacity: isLoading ? 0.7 : 1,
                  cursor: isLoading ? "not-allowed" : "pointer",
                }}
                onMouseEnter={(e) => {
                  if (!isLoading) {
                    e.currentTarget.style.background = colors.greenHover;
                  }
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = colors.green;
                }}
              >
                {isLoading ? "Signing in..." : "Sign in"}
                {!isLoading && <span style={{ marginLeft: "7px" }}>→</span>}
              </button>

              {notice && (
                <p
                  role="status"
                  aria-live="polite"
                  style={{
                    margin: "16px 0 0",
                    padding: "12px",
                    borderRadius: "7px",
                    background:
                      noticeType === "success"
                        ? colors.lightGreen
                        : noticeType === "warning"
                          ? "#FFF6E5"
                          : "#FCECEC",
                    color:
                      noticeType === "success"
                        ? colors.green
                        : noticeType === "warning"
                          ? "#946200"
                          : colors.error,
                    fontSize: "12px",
                    lineHeight: 1.6,
                  }}
                >
                  {notice}
                </p>
              )}
            </form>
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

export default Login;
