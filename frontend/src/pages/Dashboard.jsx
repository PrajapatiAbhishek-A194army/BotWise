
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useAuthStore from "../store/authStore";

const colors = {
  background: "#F7F9F8",
  surface: "#FFFFFF",
  text: "#171D19",
  muted: "#737D76",
  border: "#E3E9E5",
  green: "#087443",
  error: "#C43D3D",
};

function Dashboard() {
  const navigate = useNavigate();

  const user = useAuthStore((state) => state.user);
  const company = useAuthStore((state) => state.company);
  const logout = useAuthStore((state) => state.logout);

  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [error, setError] = useState("");

  const handleLogout = async () => {
    setIsLoggingOut(true);
    setError("");

    try {
      await logout();
      navigate("/company/login", { replace: true });
    } catch {
      setError("Unable to log out. Please try again.");
      setIsLoggingOut(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: colors.background,
        color: colors.text,
        fontFamily: "'Inter Variable', sans-serif",
      }}
    >
      <header
        style={{
          height: "70px",
          background: colors.surface,
          borderBottom: `1px solid ${colors.border}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 5%",
        }}
      >
        <strong
          style={{
            fontFamily: "'Manrope Variable', sans-serif",
            fontSize: "21px",
          }}
        >
          Bot<span style={{ color: colors.green }}>Wise</span>
        </strong>

        <button
          onClick={handleLogout}
          disabled={isLoggingOut}
          style={{
            border: `1px solid ${colors.border}`,
            borderRadius: "7px",
            padding: "10px 16px",
            background: "#FFFFFF",
            color: colors.text,
            cursor: isLoggingOut ? "not-allowed" : "pointer",
            opacity: isLoggingOut ? 0.6 : 1,
          }}
        >
          {isLoggingOut ? "Logging out..." : "Log out"}
        </button>
      </header>

      <main
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          padding: "55px 24px",
        }}
      >
        <p
          style={{
            color: colors.green,
            fontSize: "12px",
            fontWeight: 700,
            letterSpacing: "1px",
          }}
        >
          BOTWISE WORKSPACE
        </p>

        <h1
          style={{
            fontFamily: "'Manrope Variable', sans-serif",
            fontSize: "32px",
            margin: "10px 0",
          }}
        >
          Welcome to your dashboard
        </h1>

        <p style={{ color: colors.muted, lineHeight: 1.7 }}>
          Your authentication is working. This is a sample dashboard
          for testing your BotWise application.
        </p>

        {error && (
          <p role="alert" style={{ color: colors.error }}>
            {error}
          </p>
        )}

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
            gap: "18px",
            marginTop: "32px",
          }}
        >
          {[
            {
              label: "Full name",
              value: user?.fullName || "Not provided by /auth/me",
            },
            {
              label: "Email",
              value: user?.email || "Not provided by /auth/me",
            },
            {
              label: "User role",
              value: user?.role || "Unknown",
            },
            {
              label: "Account ID",
              value: user?.userAccountId || "Unknown",
            },
            {
              label: "Company",
              value: company?.companyName || "Not available",
            },
            {
              label: "Company ID",
              value: user?.companyId || "Not associated",
            },
          ].map((item) => (
            <div
              key={item.label}
              style={{
                background: colors.surface,
                border: `1px solid ${colors.border}`,
                borderRadius: "10px",
                padding: "22px",
              }}
            >
              <p
                style={{
                  color: colors.muted,
                  fontSize: "12px",
                  margin: "0 0 10px",
                }}
              >
                {item.label}
              </p>

              <strong style={{ fontSize: "15px", overflowWrap: "anywhere" }}>
                {item.value}
              </strong>
            </div>
          ))}
        </div>

        <div
          style={{
            marginTop: "25px",
            padding: "18px 20px",
            background: "#EAF5EE",
            borderRadius: "9px",
            color: colors.green,
            fontSize: "13px",
            lineHeight: 1.7,
          }}
        >
          Authentication successful. Only authenticated users can
          access this page.
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
