import { useCallback, useEffect, useState } from "react";

import useAuthStore from "../../store/authStore";
import Sidebar from "./Sidebar";
import GlobalSearch from "./GlobalSearch";

const colors = {
  background: "#F8FAF9",
  white: "#FFFFFF",
  text: "#171D19",
  muted: "#737D76",
  border: "#E3E9E5",
  green: "#087443",
};
import { useLocation, useNavigate } from "react-router-dom";
function DashboardLayout({ children }) {
  const navigate = useNavigate();

  const user = useAuthStore((state) => state.user);
  const company = useAuthStore((state) => state.company);
  const logout = useAuthStore((state) => state.logout);

  const [collapsed, setCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState("");

  const location = useLocation();
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);
  const openSearch = useCallback(() => {
    setSearchOpen(true);
    setMobileMenuOpen(false);
  }, []);

  const closeSearch = useCallback(() => {
    setSearchOpen(false);
  }, []);

  // Handle the global search keyboard event.
  // Open global search using Ctrl + K or Cmd + K.
  useEffect(() => {
    function handleKeyboardShortcut(event) {
      const isSearchShortcut =
        event.key.toLowerCase() === "k" && (event.ctrlKey || event.metaKey);

      if (!isSearchShortcut) return;

      event.preventDefault();
      setSearchOpen(true);
      setMobileMenuOpen(false);
    }

    window.addEventListener("keydown", handleKeyboardShortcut);

    return () => {
      window.removeEventListener("keydown", handleKeyboardShortcut);
    };
  }, []);

  // Close the mobile drawer when navigating or resizing to desktop.
  useEffect(() => {
    function handleResize() {
      if (window.innerWidth > 768) {
        setMobileMenuOpen(false);
      }
    }

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Logout using the existing Zustand authentication store.
  const handleLogout = useCallback(async () => {
    if (isLoggingOut) return;

    setIsLoggingOut(true);
    setLogoutError("");

    try {
      await logout();
      navigate("/company/login", { replace: true });
    } catch (error) {
      setLogoutError(error?.message || "Unable to log out. Please try again.");
    } finally {
      setIsLoggingOut(false);
    }
  }, [logout, navigate, isLoggingOut]);

  return (
    <div
      className="botwise-dashboard-layout"
      style={{
        minHeight: "100vh",
        display: "flex",
        background: colors.background,
        color: colors.text,
        fontFamily: "'Inter Variable', sans-serif",
      }}
    >
      {/* Desktop sidebar */}
      <div className="botwise-desktop-sidebar">
        <Sidebar
          user={user}
          company={company}
          collapsed={collapsed}
          onToggle={() => setCollapsed((current) => !current)}
          onSearchClick={openSearch}
          onLogout={handleLogout}
          isLoggingOut={isLoggingOut}
        />
      </div>

      {/* Mobile sidebar toggle */}
      <button
        type="button"
        className="botwise-mobile-sidebar-trigger"
        onClick={() => setMobileMenuOpen(true)}
        aria-label="Open navigation"
        title="Open navigation"
      >
        <svg
          width="21"
          height="21"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        >
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <path d="M9 4v16" />
        </svg>
      </button>

      {/* Mobile sidebar drawer */}
      {mobileMenuOpen && (
        <div
          className="botwise-mobile-sidebar-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setMobileMenuOpen(false);
            }
          }}
        >
          <div className="botwise-mobile-sidebar-panel">
            <Sidebar
              user={user}
              company={company}
              collapsed={false}
              onToggle={() => setMobileMenuOpen(false)}
              onSearchClick={openSearch}
              onLogout={handleLogout}
              isLoggingOut={isLoggingOut}
            />
          </div>
        </div>
      )}

      {/* Main dashboard content */}
      <main
        className="botwise-dashboard-main"
        style={{
          flex: 1,
          minWidth: 0,
          minHeight: "100vh",
          background: colors.background,
          boxSizing: "border-box",
        }}
      >
        {logoutError && (
          <div
            role="alert"
            style={{
              margin: "18px 24px 0",
              padding: "12px 15px",
              border: "1px solid #F1CACA",
              borderRadius: 9,
              background: "#FDF1F1",
              color: "#C43D3D",
              fontSize: 13,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 12,
            }}
          >
            <span>{logoutError}</span>

            <button
              type="button"
              onClick={() => setLogoutError("")}
              aria-label="Dismiss error"
              style={{
                border: 0,
                background: "transparent",
                color: "inherit",
                cursor: "pointer",
                fontSize: 18,
              }}
            >
              ×
            </button>
          </div>
        )}

        {children}
      </main>

      {/* Global search modal */}
      <GlobalSearch isOpen={searchOpen} onClose={closeSearch} />
    </div>
  );
}

export default DashboardLayout;
