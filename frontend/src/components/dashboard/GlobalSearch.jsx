import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

const RECENT_SEARCH_KEY = "botwise_recent_searches";

const searchItems = [
  {
    title: "Overview",
    description: "View your company dashboard",
    category: "Workspace",
    path: "/dashboard",
    keywords: "home dashboard overview",
  },
  {
    title: "AI Agents",
    description: "Manage your AI chatbots",
    category: "Workspace",
    path: "/dashboard/agents",
    keywords: "bots chatbot agents assistants",
  },
  {
    title: "Knowledge Base",
    description: "Manage your business knowledge",
    category: "Workspace",
    path: "/dashboard/knowledge",
    keywords: "documents files knowledge data",
  },
  {
    title: "Conversations",
    description: "View customer conversations",
    category: "Workspace",
    path: "/dashboard/conversations",
    keywords: "messages chats customers history",
  },
  {
    title: "Integrations",
    description: "Connect external services",
    category: "Workspace",
    path: "/dashboard/integrations",
    keywords: "connect integrations apps services",
  },
  {
    title: "Analytics",
    description: "Review chatbot performance",
    category: "Insights",
    path: "/dashboard/analytics",
    keywords: "reports statistics analytics performance",
  },
  {
    title: "Team Members",
    description: "Manage your company team",
    category: "Management",
    path: "/dashboard/team",
    keywords: "employees users staff members",
  },
  {
    title: "Subscription",
    description: "Manage your subscription plan",
    category: "Management",
    path: "/dashboard/subscription",
    keywords: "billing payment plan pricing",
  },
];

const colors = {
  text: "#171D19",
  muted: "#737D76",
  border: "#E3E9E5",
  green: "#087443",
  lightGreen: "#EAF5EE",
  background: "#FFFFFF",
};

function SearchIcon({ size = 20 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-4-4" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
    >
      <path d="m18 6-12 12M6 6l12 12" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M7 17 17 7M7 7h10v10" />
    </svg>
  );
}

function RecentIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

function GlobalSearch({ isOpen, onClose }) {
  const navigate = useNavigate();
  const inputRef = useRef(null);

  const [query, setQuery] = useState("");
  const [recentItems, setRecentItems] = useState([]);
  const [selectedIndex, setSelectedIndex] = useState(0);

  // Load recently visited destinations.
  useEffect(() => {
    if (!isOpen) return;

    try {
      const saved = JSON.parse(localStorage.getItem(RECENT_SEARCH_KEY) || "[]");

      setRecentItems(Array.isArray(saved) ? saved : []);
    } catch {
      setRecentItems([]);
    }

    setQuery("");
    setSelectedIndex(0);

    const timer = setTimeout(() => {
      inputRef.current?.focus();
    }, 50);

    return () => clearTimeout(timer);
  }, [isOpen]);

  // Keyboard shortcuts.
  // Keyboard shortcuts.
  // Close the search modal with Escape.
  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  // Filter navigation results.
  const filteredItems = searchItems.filter((item) => {
    const searchableText = [
      item.title,
      item.description,
      item.category,
      item.keywords,
    ]
      .join(" ")
      .toLowerCase();

    return searchableText.includes(query.trim().toLowerCase());
  });

  const displayedItems = query.trim()
    ? filteredItems
    : recentItems
        .map((path) => searchItems.find((item) => item.path === path))
        .filter(Boolean);

  // Open a selected destination.
  function handleSelect(item) {
    const updatedRecent = [
      item.path,
      ...recentItems.filter((path) => path !== item.path),
    ].slice(0, 5);

    setRecentItems(updatedRecent);

    try {
      localStorage.setItem(RECENT_SEARCH_KEY, JSON.stringify(updatedRecent));
    } catch {
      // Search navigation still works if browser storage is unavailable.
    }

    onClose();
    navigate(item.path);
  }

  // Keyboard navigation inside the results.
  function handleInputKeyDown(event) {
    if (event.key === "ArrowDown" && displayedItems.length) {
      event.preventDefault();
      setSelectedIndex((current) =>
        Math.min(current + 1, displayedItems.length - 1),
      );
    }

    if (event.key === "ArrowUp" && displayedItems.length) {
      event.preventDefault();
      setSelectedIndex((current) => Math.max(current - 1, 0));
    }

    if (event.key === "Enter" && displayedItems[selectedIndex]) {
      event.preventDefault();
      handleSelect(displayedItems[selectedIndex]);
    }
  }

  if (!isOpen) return null;

  return (
    <div
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 1000,
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "center",
        padding: "min(14vh, 110px) 16px 24px",
        background: "rgba(20, 25, 22, 0.30)",
        backdropFilter: "blur(3px)",
        boxSizing: "border-box",
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-label="Search BotWise"
        style={{
          width: "100%",
          maxWidth: 640,
          maxHeight: "min(620px, 78vh)",
          display: "flex",
          flexDirection: "column",
          background: colors.background,
          border: `1px solid ${colors.border}`,
          borderRadius: 17,
          boxShadow: "0 18px 60px rgba(0,0,0,0.16)",
          overflow: "hidden",
          color: colors.text,
        }}
      >
        {/* Search input */}
        <div
          style={{
            minHeight: 64,
            display: "flex",
            alignItems: "center",
            gap: 13,
            padding: "0 21px",
            borderBottom: `1px solid ${colors.border}`,
          }}
        >
          <span style={{ color: colors.muted, display: "flex" }}>
            <SearchIcon />
          </span>

          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setSelectedIndex(0);
            }}
            onKeyDown={handleInputKeyDown}
            placeholder="Search BotWise..."
            aria-label="Search BotWise"
            style={{
              flex: 1,
              minWidth: 0,
              border: "none",
              outline: "none",
              background: "transparent",
              color: colors.text,
              fontFamily: "'Inter Variable', sans-serif",
              fontSize: 15,
            }}
          />

          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            title="Close"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 32,
              height: 32,
              border: "none",
              borderRadius: 7,
              background: "transparent",
              color: colors.muted,
              cursor: "pointer",
            }}
          >
            <CloseIcon />
          </button>
        </div>

        {/* Results heading */}
        <div style={{ padding: "19px 23px 10px" }}>
          <p
            style={{
              margin: 0,
              fontSize: 12,
              fontWeight: 600,
              color: colors.muted,
            }}
          >
            {query.trim() ? "Search results" : "Recently visited"}
          </p>
        </div>

        {/* Search results */}
        <div
          style={{
            overflowY: "auto",
            padding: "0 12px 15px",
            minHeight: 100,
          }}
        >
          {displayedItems.length > 0 ? (
            displayedItems.map((item, index) => (
              <button
                key={item.path}
                type="button"
                onClick={() => handleSelect(item)}
                onMouseEnter={() => setSelectedIndex(index)}
                style={{
                  width: "100%",
                  minHeight: 62,
                  display: "flex",
                  alignItems: "center",
                  gap: 13,
                  padding: "10px 12px",
                  textAlign: "left",
                  border: "none",
                  borderRadius: 9,
                  background:
                    selectedIndex === index ? colors.lightGreen : "transparent",
                  color: colors.text,
                  cursor: "pointer",
                }}
              >
                <span
                  style={{
                    width: 34,
                    height: 34,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    border: `1px solid ${colors.border}`,
                    borderRadius: 9,
                    background: colors.white,
                    color: colors.muted,
                  }}
                >
                  {query.trim() ? <SearchIcon size={17} /> : <RecentIcon />}
                </span>

                <span style={{ flex: 1, minWidth: 0 }}>
                  <span
                    style={{
                      display: "block",
                      fontSize: 14,
                      fontWeight: 550,
                    }}
                  >
                    {item.title}
                  </span>

                  <span
                    style={{
                      display: "block",
                      marginTop: 3,
                      fontSize: 12,
                      color: colors.muted,
                    }}
                  >
                    {item.description}
                  </span>
                </span>

                <span
                  style={{
                    fontSize: 11,
                    color: colors.muted,
                    marginRight: 5,
                  }}
                >
                  {item.category}
                </span>

                <span style={{ color: colors.muted, display: "flex" }}>
                  <ArrowIcon />
                </span>
              </button>
            ))
          ) : (
            <div
              style={{
                padding: "42px 15px",
                textAlign: "center",
                color: colors.muted,
                fontSize: 14,
              }}
            >
              {query.trim()
                ? `No results found for "${query}".`
                : "Your recently visited pages will appear here."}
            </div>
          )}
        </div>

        {/* Keyboard hints */}
        <div
          style={{
            minHeight: 42,
            display: "flex",
            alignItems: "center",
            gap: 17,
            padding: "0 21px",
            borderTop: `1px solid ${colors.border}`,
            color: colors.muted,
            fontSize: 11,
          }}
        >
          <span>↑ ↓ Navigate</span>
          <span>↵ Select</span>
          <span>Esc Close</span>
        </div>
      </section>
    </div>
  );
}

export default GlobalSearch;
