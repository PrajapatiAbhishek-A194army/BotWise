
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

const colors = {
  text: "#171D19",
  muted: "#737D76",
  border: "#E3E9E5",
  green: "#087443",
  lightGreen: "#EAF5EE",
  hover: "#F5F8F6",
  white: "#FFFFFF",
  danger: "#C43D3D",
  dangerBackground: "#FDF1F1",
};

// Profile menu icons.
function MenuIcon({ name, size = 19 }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    style: { flexShrink: 0 },
  };

  const icons = {
    upgrade: (
      <>
        <path d="m12 3 2.5 5.5L20 11l-5.5 2.5L12 19l-2.5-5.5L4 11l5.5-2.5L12 3Z" />
        <path d="m19 14 1.2 2.8L23 18l-2.8 1.2L19 22l-1.2-2.8L15 18l2.8-1.2L19 14Z" />
      </>
    ),
    profile: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21a8 8 0 0 1 16 0" />
      </>
    ),
    company: (
      <>
        <rect x="3" y="4" width="18" height="17" rx="2" />
        <path d="M9 21V8h6v13M7 11h.01M7 15h.01M17 11h.01M17 15h.01" />
      </>
    ),
    subscription: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v10M15 9.5c0-1.1-1.3-2-3-2s-3 .9-3 2 1.3 2 3 2 3 .9 3 2-1.3 2-3 2-3-.9-3-2" />
      </>
    ),
    help: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01" />
      </>
    ),
    logout: (
      <>
        <path d="M10 17l5-5-5-5M15 12H3" />
        <path d="M12 3h6a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3h-6" />
      </>
    ),
    chevron: <path d="m9 18 6-6-6-6" />,
  };

  return <svg {...common}>{icons[name]}</svg>;
}

function ProfileMenu({
  user,
  company,
  onLogout,
  isLoggingOut = false,
  collapsed = false,
  onHelpClick,
  onProfileClick,
  onCompanySettingsClick,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);
  const navigate = useNavigate();

  const fullName = user?.fullName || "User";
  const email = user?.email || "";
  const companyName = company?.companyName || "Your company";
  const initial = fullName.trim().charAt(0).toUpperCase() || "U";

  const roleLabel = user?.role
    ? user.role.replaceAll("_", " ").toLowerCase().replace(/\b\w/g, (char) => char.toUpperCase())
    : "Company account";

  // Close the menu when clicking outside.
  useEffect(() => {
    function handleOutsideClick(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }

    function handleEscape(event) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  function handleAction(callback) {
    setIsOpen(false);
    callback?.();
  }

  async function handleLogout() {
    if (!onLogout || isLoggingOut) return;

    setIsOpen(false);
    await onLogout();
  }

  const menuButtonStyle = {
    width: "100%",
    minHeight: 42,
    display: "flex",
    alignItems: "center",
    gap: 12,
    padding: "0 11px",
    border: "none",
    borderRadius: 8,
    background: "transparent",
    color: colors.text,
    textAlign: "left",
    fontFamily: "'Inter Variable', sans-serif",
    fontSize: 13,
    fontWeight: 450,
    cursor: "pointer",
  };

  return (
    <div
      ref={menuRef}
      style={{
        width: "100%",
        position: "relative",
      }}
    >
      {/* Profile trigger */}
      <button
        type="button"
        onClick={() => setIsOpen((current) => !current)}
        aria-expanded={isOpen}
        aria-label="Open profile menu"
        title={collapsed ? fullName : undefined}
        style={{
          width: "100%",
          minHeight: 49,
          display: "flex",
          alignItems: "center",
          justifyContent: collapsed ? "center" : "flex-start",
          gap: 10,
          padding: collapsed ? 0 : "5px 8px",
          border: "none",
          borderRadius: 9,
          background: isOpen ? colors.hover : "transparent",
          cursor: "pointer",
          textAlign: "left",
        }}
      >
        <span
          style={{
            width: 34,
            height: 34,
            minWidth: 34,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: "50%",
            background: colors.lightGreen,
            color: colors.green,
            fontSize: 13,
            fontWeight: 650,
            fontFamily: "'Manrope Variable', sans-serif",
          }}
        >
          {initial}
        </span>

        {!collapsed && (
          <>
            <span style={{ flex: 1, minWidth: 0 }}>
              <span
                style={{
                  display: "block",
                  color: colors.text,
                  fontSize: 13,
                  fontWeight: 600,
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {fullName}
              </span>

              <span
                style={{
                  display: "block",
                  marginTop: 2,
                  color: colors.muted,
                  fontSize: 11,
                }}
              >
                {roleLabel}
              </span>
            </span>

            <span style={{ color: colors.muted, display: "flex" }}>
              <MenuIcon name="chevron" size={16} />
            </span>
          </>
        )}
      </button>

      {/* Profile dropdown */}
      {isOpen && (
        <div
          role="menu"
          style={{
            position: "absolute",
            bottom: 0,
            left: collapsed ? "calc(100% + 10px)" : 0,
            width: collapsed ? 285 : "100%",
            minWidth: 245,
            padding: 8,
            background: colors.white,
            border: `1px solid ${colors.border}`,
            borderRadius: 13,
            boxShadow: "0 8px 35px rgba(0,0,0,0.12)",
            zIndex: 100,
            boxSizing: "border-box",
          }}
        >
          {/* Account information */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 11,
              padding: "10px 9px 13px",
            }}
          >
            <span
              style={{
                width: 37,
                height: 37,
                minWidth: 37,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "50%",
                background: colors.lightGreen,
                color: colors.green,
                fontSize: 14,
                fontWeight: 650,
                fontFamily: "'Manrope Variable', sans-serif",
              }}
            >
              {initial}
            </span>

            <span style={{ minWidth: 0, flex: 1 }}>
              <span
                style={{
                  display: "block",
                  color: colors.text,
                  fontSize: 13,
                  fontWeight: 600,
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {fullName}
              </span>

              <span
                style={{
                  display: "block",
                  marginTop: 3,
                  color: colors.muted,
                  fontSize: 11,
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {email}
              </span>
            </span>
          </div>

          <div
            style={{
              height: 1,
              background: colors.border,
              margin: "0 3px 7px",
            }}
          />

          {/* Upgrade plan */}
          <button
            type="button"
            role="menuitem"
            onClick={() =>
              handleAction(() => navigate("/dashboard/subscription"))
            }
            style={menuButtonStyle}
          >
            <MenuIcon name="upgrade" />
            <span>Upgrade plan</span>
          </button>

          {/* Profile */}
          <button
            type="button"
            role="menuitem"
            onClick={() => handleAction(onProfileClick)}
            style={menuButtonStyle}
          >
            <MenuIcon name="profile" />
            <span>Profile</span>
          </button>

          {/* Company settings */}
          <button
            type="button"
            role="menuitem"
            onClick={() => handleAction(onCompanySettingsClick)}
            style={menuButtonStyle}
          >
            <MenuIcon name="company" />
            <span>Company settings</span>
          </button>

          <div
            style={{
              height: 1,
              background: colors.border,
              margin: "7px 3px",
            }}
          />

          {/* Help */}
          <button
            type="button"
            role="menuitem"
            onClick={() => handleAction(onHelpClick)}
            style={menuButtonStyle}
          >
            <MenuIcon name="help" />
            <span>Help</span>
          </button>

          {/* Logout */}
          <button
            type="button"
            role="menuitem"
            disabled={isLoggingOut}
            onClick={handleLogout}
            style={{
              ...menuButtonStyle,
              color: colors.danger,
              cursor: isLoggingOut ? "not-allowed" : "pointer",
              opacity: isLoggingOut ? 0.6 : 1,
            }}
          >
            <MenuIcon name="logout" />
            <span>
              {isLoggingOut ? "Logging out..." : "Log out"}
            </span>
          </button>
        </div>
      )}
    </div>
  );
}

export default ProfileMenu;
