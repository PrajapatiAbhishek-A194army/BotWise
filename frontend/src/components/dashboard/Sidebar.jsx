import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import WorkspaceSelector from "./WorkspaceSelector";
import ProfileMenu from "./ProfileMenu";
import botwiseLogo from "../../assets/Teal AI Chat Bubble Emblem.png";

const navigationGroups = [
  {
    title: "Workspace",
    items: [
      { label: "Overview", path: "/dashboard", icon: "overview" },
      { label: "AI Agents", path: "/dashboard/agents", icon: "bot" },
      {
        label: "Knowledge Base",
        path: "/dashboard/knowledge",
        icon: "database",
      },
      {
        label: "Conversations",
        path: "/dashboard/conversations",
        icon: "messages",
      },
      {
        label: "Integrations",
        path: "/dashboard/integrations",
        icon: "integrations",
      },
    ],
  },
  {
    title: "Insights",
    items: [
      { label: "Analytics", path: "/dashboard/analytics", icon: "analytics" },
    ],
  },
  {
    title: "Management",
    items: [
      { label: "Team Members", path: "/dashboard/team", icon: "users" },
      {
        label: "Subscription",
        path: "/dashboard/subscription",
        icon: "billing",
      },
    ],
  },
];

const colors = {
  text: "#171D19",
  muted: "#737D76",
  border: "#E3E9E5",
  green: "#087443",
  lightGreen: "#EAF5EE",
  white: "#FFFFFF",
};

function SidebarIcon({ name, size = 19 }) {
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

  const paths = {
    overview: (
      <>
        <rect x="3" y="3" width="8" height="8" rx="2" />
        <rect x="13" y="3" width="8" height="5" rx="2" />
        <rect x="13" y="10" width="8" height="11" rx="2" />
        <rect x="3" y="13" width="8" height="8" rx="2" />
      </>
    ),
    bot: (
      <>
        <rect x="3" y="7" width="18" height="14" rx="4" />
        <path d="M12 3v4M8 13h.01M16 13h.01M9 17h6M8 3h8" />
      </>
    ),
    database: (
      <>
        <ellipse cx="12" cy="5" rx="8" ry="3" />
        <path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
      </>
    ),
    messages: (
      <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8z" />
    ),
    integrations: (
      <>
        <rect x="3" y="3" width="7" height="7" rx="2" />
        <rect x="14" y="3" width="7" height="7" rx="2" />
        <rect x="3" y="14" width="7" height="7" rx="2" />
        <rect x="14" y="14" width="7" height="7" rx="2" />
      </>
    ),
    analytics: (
      <>
        <path d="M3 3v18h18" />
        <path d="m7 14 4-4 4 3 6-7" />
      </>
    ),
    users: (
      <>
        <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="10" cy="7" r="4" />
        <path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </>
    ),
    billing: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="M3 10h18M7 15h3" />
      </>
    ),
    search: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4-4" />
      </>
    ),
    collapse: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M9 3v18" />
      </>
    ),
    expand: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M15 3v18" />
      </>
    ),
  };

  return <svg {...common}>{paths[name]}</svg>;
}

function Sidebar({
  user,
  company,
  collapsed = false,
  onToggle,
  onSearchClick,
  onLogout,
  isLoggingOut = false,
}) {
  const navigate = useNavigate();
  const [logoHovered, setLogoHovered] = useState(false);

  const sidebarWidth = collapsed ? 68 : 260;

  const iconButtonStyle = {
    width: 34,
    height: 34,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    border: "none",
    borderRadius: 8,
    background: "transparent",
    color: colors.text,
    cursor: "pointer",
    flexShrink: 0,
  };

  const navigationButtonStyle = (active) => ({
    display: "flex",
    alignItems: "center",
    gap: 11,
    width: "100%",
    minHeight: collapsed ? 36 : 40,
    padding: collapsed ? "0" : "0 11px",
    justifyContent: collapsed ? "center" : "flex-start",
    boxSizing: "border-box",
    borderRadius: 8,
    textDecoration: "none",
    fontSize: 14,
    fontWeight: active ? 600 : 450,
    color: active ? colors.green : colors.text,
    background: active ? colors.lightGreen : "transparent",
    transition: "background 150ms ease, color 150ms ease",
    whiteSpace: "nowrap",
    overflow: "hidden",
  });

  return (
    <aside
      style={{
        width: sidebarWidth,
        minWidth: sidebarWidth,
        height: "100vh",
        position: "sticky",
        top: 0,
        display: "flex",
        flexDirection: "column",
        background: colors.white,
        borderRight: `1px solid ${colors.border}`,
        transition: "width 200ms ease, min-width 200ms ease",
        zIndex: 20,
        overflow: "visible",
        boxSizing: "border-box",
      }}
    >
      {/* Brand and search */}

      {/* Brand, search and sidebar toggle */}
      <div
        onMouseEnter={() => setLogoHovered(true)}
        onMouseLeave={() => setLogoHovered(false)}
        style={{
          height: collapsed ? 102 : 58,
          minHeight: collapsed ? 102 : 58,
          display: "flex",
          flexDirection: collapsed ? "column" : "row",
          alignItems: "center",
          justifyContent: collapsed ? "flex-start" : "space-between",
          gap: collapsed ? 5 : 8,
          padding: collapsed ? "7px 0 5px" : "0 14px",
          position: "relative",
          boxSizing: "border-box",
        }}
      >
        {/* Logo */}
        <button
          type="button"
          onClick={() => navigate("/dashboard")}
          title="BotWise home"
          aria-label="BotWise home"
          style={{
            height: collapsed ? 35 : 40,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
            padding: 0,
            border: 0,
            background: "transparent",
            cursor: "pointer",
            minWidth: 0,
            flexShrink: 0,
          }}
        >
          <img
            src={botwiseLogo}
            alt="BotWise"
            style={{
              width: collapsed ? 30 : 34,
              height: collapsed ? 30 : 34,
              objectFit: "contain",
              flexShrink: 0,
            }}
          />

          {!collapsed && (
            <span
              style={{
                fontFamily: "'Manrope Variable', sans-serif",
                fontSize: 21,
                fontWeight: 800,
                letterSpacing: "-0.8px",
                color: colors.text,
              }}
            >
              Bot<span style={{ color: colors.green }}>Wise</span>
            </span>
          )}
        </button>

        {/* Search */}
        <button
          type="button"
          onClick={onSearchClick}
          title="Search (Ctrl + K)"
          aria-label="Search"
          style={{
            ...iconButtonStyle,
            width: 36,
            height: 36,
            marginLeft: collapsed ? "0" : "0 auto 0 4px",
            border: `1px solid ${collapsed ? colors.border : "transparent"}`,
            borderRadius: 9,
            background: "transparent",
          }}
        >
          <SidebarIcon name="search" size={19} />
        </button>

        {/* Sidebar toggle */}
        {(!collapsed || logoHovered) && (
          <button
            type="button"
            onClick={onToggle}
            title={collapsed ? "Open sidebar" : "Collapse sidebar"}
            aria-label={collapsed ? "Open sidebar" : "Collapse sidebar"}
            style={{
              ...iconButtonStyle,
              width: 29,
              height: 29,
              position: "absolute",
              right: -14,
              top: 9,
              background: colors.white,
              border: `1px solid ${colors.border}`,
              boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
              zIndex: 3,
            }}
          >
            <SidebarIcon name={collapsed ? "expand" : "collapse"} size={16} />
          </button>
        )}
      </div>

      {/* Company workspace */}
      <div
        style={{
          padding: collapsed ? "5px 7px 9px" : "7px 12px 12px",
        }}
      >
        <WorkspaceSelector company={company} collapsed={collapsed} />
      </div>

      <div
        style={{
          height: 1,
          flexShrink: 0,
          background: colors.border,
          margin: collapsed ? "0 9px 9px" : "0 12px 10px",
        }}
      />

      {/* Main navigation */}
      <nav
        className="botwise-sidebar-navigation"
        aria-label="Dashboard navigation"
        style={{
          flex: 1,
          minHeight: 0,
          overflowY: "auto",
          overflowX: "hidden",
          padding: collapsed ? "0 7px" : "0 12px",
        }}
      >
        {navigationGroups.map((group) => (
          <div key={group.title} style={{ marginBottom: collapsed ? 10 : 18 }}>
            {!collapsed && (
              <p
                style={{
                  margin: "0 0 6px 10px",
                  color: colors.muted,
                  fontSize: 11,
                  fontWeight: 650,
                  letterSpacing: "0.7px",
                  textTransform: "uppercase",
                }}
              >
                {group.title}
              </p>
            )}

            <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
              {group.items.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === "/dashboard"}
                  title={collapsed ? item.label : undefined}
                  style={({ isActive }) => navigationButtonStyle(isActive)}
                >
                  {({ isActive }) => (
                    <>
                      <SidebarIcon
                        name={item.icon}
                        size={collapsed ? 18 : 19}
                      />
                      {!collapsed && <span>{item.label}</span>}
                    </>
                  )}
                </NavLink>
              ))}
            </div>
          </div>
        ))}
      </nav>

      {/* Profile menu */}
      <div
        style={{
          flexShrink: 0,
          padding: collapsed ? "8px 7px 10px" : "9px 12px 12px",
          borderTop: `1px solid ${colors.border}`,
        }}
      >
        <ProfileMenu
          user={user}
          company={company}
          onLogout={onLogout}
          isLoggingOut={isLoggingOut}
          collapsed={collapsed}
        />
      </div>
    </aside>
  );
}

export default Sidebar;
