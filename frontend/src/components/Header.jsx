import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import useAuthStore from "../store/authStore";
import { AnimatePresence, motion } from "motion/react";
import botwiseLogo from "../assets/Teal AI Chat Bubble Emblem.png";

const colors = {
  text: "#1C1C1C",
  muted: "#737373",
  green: "#0E7E4E",
  border: "#E5E7EB",
  white: "#FFFFFF",
};

const navLinks = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
  { label: "Testimonials", href: "#testimonials" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(() => window.innerWidth <= 760);

  const authStatus = useAuthStore((state) => state.authStatus);
  const isInitialized = useAuthStore((state) => state.isInitialized);

  const isAuthenticated = isInitialized && authStatus === "authenticated";

  const isGuest = isInitialized && authStatus === "unauthenticated";

  // Responsive breakpoint
  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth <= 760;

      setIsMobile(mobile);

      if (!mobile) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // Close menu with Escape key
  useEffect(() => {
    if (!menuOpen) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [menuOpen]);

  const styles = {
    wrapper: {
      position: "sticky",
      top: 0,
      zIndex: 100,
      width: "100%",
      background: "rgba(248, 250, 249, 0.94)",
      backdropFilter: "blur(14px)",
      borderBottom: `1px solid ${colors.border}`,
    },

    container: {
      width: "min(1160px, calc(100% - 48px))",
      minHeight: "72px",
      margin: "0 auto",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: "24px",
      position: "relative",
    },

    logo: {
      display: "flex",
      alignItems: "center",
      gap: "9px",
      textDecoration: "none",
      color: colors.text,
      fontFamily: "'Manrope Variable', sans-serif",
      fontSize: "23px",
      fontWeight: 800,
      letterSpacing: "-1px",
      flexShrink: 0,
    },

    logoImage: {
      width: "43px",
      height: "43px",
      objectFit: "contain",
    },

    nav: {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "clamp(14px, 2.2vw, 30px)",
    },

    navLink: {
      color: "#525252",
      fontFamily: "'Inter Variable', sans-serif",
      fontSize: "13px",
      fontWeight: 500,
      textDecoration: "none",
      whiteSpace: "nowrap",
    },

    actions: {
      display: "flex",
      alignItems: "center",
      gap: "22px",
      flexShrink: 0,
    },

    login: {
      color: colors.text,
      fontSize: "13px",
      fontWeight: 500,
      textDecoration: "none",
      fontFamily: "'Inter Variable', sans-serif",
    },

    cta: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "11px 17px",
      background: colors.green,
      color: colors.white,
      border: "1px solid #0E7E4E",
      borderRadius: "7px",
      fontSize: "12px",
      fontWeight: 600,
      textDecoration: "none",
      fontFamily: "'Inter Variable', sans-serif",
      whiteSpace: "nowrap",
    },

    menuButton: {
      width: "42px",
      height: "42px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      border: `1px solid ${colors.border}`,
      borderRadius: "8px",
      background: colors.white,
      color: colors.text,
      cursor: "pointer",
      flexShrink: 0,
    },

    mobileMenu: {
      position: "absolute",
      top: "calc(100% + 8px)",
      left: 0,
      right: 0,
      padding: "22px",
      background: colors.white,
      border: `1px solid ${colors.border}`,
      borderRadius: "12px",
      boxShadow: "0 16px 35px rgba(0,0,0,0.09)",
      display: "flex",
      flexDirection: "column",
      gap: "20px",
      transformOrigin: "top",
    },
  };

  const renderNavLinks = () =>
    navLinks.map((link, index) => (
      <motion.a
        key={link.label}
        href={link.href}
        style={styles.navLink}
        initial={false}
        whileHover={{ color: colors.green }}
        transition={{ duration: 0.2 }}
        onClick={() => setMenuOpen(false)}
        tabIndex={isMobile && !menuOpen ? -1 : 0}
      >
        {link.label}
      </motion.a>
    ));

  return (
    <header style={styles.wrapper}>
      <div style={styles.container}>
        {/* Brand */}
        <a
          href="#home"
          style={styles.logo}
          aria-label="BotWise home"
          onClick={() => setMenuOpen(false)}
        >
          <img src={botwiseLogo} alt="" style={styles.logoImage} />
          <span>
            Bot<span style={{ color: colors.green }}>Wise</span>
          </span>
        </a>

        {/* Desktop Navigation */}
        {!isMobile && (
          <>
            <nav style={styles.nav} aria-label="Main navigation">
              {renderNavLinks()}
            </nav>

            <div style={styles.actions}>
              {isAuthenticated && (
                <motion.div
                  whileHover={{ backgroundColor: "#09643D" }}
                  whileTap={{ scale: 0.97 }}
                  style={styles.cta}
                >
                  <Link
                    to="/dashboard"
                    style={{
                      color: colors.white,
                      textDecoration: "none",
                    }}
                  >
                    Dashboard →
                  </Link>
                </motion.div>
              )}

              {isGuest && (
                <>
                  <Link to="/company/login" style={styles.login}>
                    Log in
                  </Link>

                  <motion.div
                    whileHover={{ backgroundColor: "#09643D" }}
                    whileTap={{ scale: 0.97 }}
                    style={styles.cta}
                  >
                    <Link
                      to="/company/register"
                      style={{
                        color: colors.white,
                        textDecoration: "none",
                      }}
                    >
                      Get started <span style={{ marginLeft: "7px" }}>→</span>
                    </Link>
                  </motion.div>
                </>
              )}
            </div>
          </>
        )}

        {/* Mobile Menu Button */}
        {isMobile && (
          <button
            type="button"
            style={styles.menuButton}
            onClick={() => setMenuOpen((previous) => !previous)}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="botwise-mobile-menu"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <motion.path
                d="M4 7H20"
                animate={menuOpen ? { d: "M6 6L18 18" } : { d: "M4 7H20" }}
                transition={{ duration: 0.2 }}
              />

              <motion.path
                d="M4 12H20"
                animate={{
                  opacity: menuOpen ? 0 : 1,
                  scaleX: menuOpen ? 0 : 1,
                }}
                transition={{ duration: 0.15 }}
              />

              <motion.path
                d="M4 17H20"
                animate={menuOpen ? { d: "M6 18L18 6" } : { d: "M4 17H20" }}
                transition={{ duration: 0.2 }}
              />
            </svg>
          </button>
        )}

        {/* Animated Mobile Navigation */}
        <AnimatePresence>
          {isMobile && menuOpen && (
            <motion.nav
              id="botwise-mobile-menu"
              aria-label="Mobile navigation"
              style={styles.mobileMenu}
              initial={{
                opacity: 0,
                height: 0,
                y: -8,
              }}
              animate={{
                opacity: 1,
                height: "auto",
                y: 0,
              }}
              exit={{
                opacity: 0,
                height: 0,
                y: -8,
              }}
              transition={{
                duration: 0.25,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {renderNavLinks()}

              <div
                style={{
                  borderTop: `1px solid ${colors.border}`,
                  paddingTop: "18px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "17px",
                }}
              >
                {isAuthenticated && (
                  <Link
                    to="/dashboard"
                    style={{
                      ...styles.cta,
                      textAlign: "center",
                    }}
                    onClick={() => setMenuOpen(false)}
                  >
                    Dashboard →
                  </Link>
                )}

                {isGuest && (
                  <>
                    <Link
                      to="/company/login"
                      style={styles.login}
                      onClick={() => setMenuOpen(false)}
                    >
                      Log in
                    </Link>

                    <Link
                      to="/company/register"
                      style={{
                        ...styles.cta,
                        textAlign: "center",
                      }}
                      onClick={() => setMenuOpen(false)}
                    >
                      Get started →
                    </Link>
                  </>
                )}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
