import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import logo from "../../assets/Teal AI Chat Bubble Emblem.png";
const colors = {
  text: "#1C1C1C",
  muted: "#737373",
  green: "#0E7E4E",
  border: "#E5E7EB",
  white: "#FFFFFF",
};
const footerLinks = {
  Product: [
    { label: "Features", href: "#features" },
    { label: "How it works", href: "#how-it-works" },
    { label: "Pricing", href: "#pricing" },
  ],
  Company: [
    { label: "Testimonials", href: "#testimonials" },
    { label: "Contact", href: "#contact" },
  ],
};

function Footer() {
  const shouldReduceMotion = useReducedMotion();
  const [screenSize, setScreenSize] = useState({
    isMobile: false,
    isTablet: false,
  });

  useEffect(() => {
    const mobileQuery = window.matchMedia("(max-width: 600px)");
    const tabletQuery = window.matchMedia("(max-width: 900px)");

    const updateScreenSize = () => {
      setScreenSize({
        isMobile: mobileQuery.matches,
        isTablet: tabletQuery.matches,
      });
    };

    updateScreenSize();

    mobileQuery.addEventListener("change", updateScreenSize);
    tabletQuery.addEventListener("change", updateScreenSize);

    return () => {
      mobileQuery.removeEventListener("change", updateScreenSize);
      tabletQuery.removeEventListener("change", updateScreenSize);
    };
  }, []);

  const { isMobile, isTablet } = screenSize;
  return (
    <footer
      style={{
        background: "#171717",
        color: "#FFFFFF",
        padding: isMobile
          ? "55px 0 22px"
          : isTablet
            ? "65px 0 24px"
            : "75px 7% 25px",
        width: "100%",
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          width: isMobile
            ? "calc(100% - 32px)"
            : isTablet
              ? "calc(100% - 40px)"
              : "100%",
          margin: "0 auto",
          minWidth: 0,
        }}
      >
        {/* Main footer content */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: isMobile
              ? "repeat(2, minmax(0, 1fr))"
              : isTablet
                ? "repeat(2, minmax(0, 1fr))"
                : "minmax(260px, 1.7fr) repeat(3, minmax(130px, 1fr))",
            gap: isMobile ? "35px 22px" : isTablet ? "40px 30px" : "45px",
            paddingBottom: isMobile ? "38px" : "55px",
          }}
        >
          {/* Brand */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{
              gridColumn: isMobile || isTablet ? "1 / -1" : "auto",
              maxWidth: "390px",
              width: "100%",
            }}
          >
            <a
              href="#home"
              aria-label="BotWise home"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "12px",
                textDecoration: "none",
                color: "#FFFFFF",
              }}
            >
              <img
                src={logo}
                alt="BotWise logo"
                style={{
                  width: isMobile ? "36px" : "42px",
                  height: isMobile ? "36px" : "42px",
                  objectFit: "contain",
                }}
              />

              <span
                style={{
                  fontFamily: "'Manrope Variable', sans-serif",
                  fontSize: isMobile ? "21px" : "24px",
                  fontWeight: 800,
                  letterSpacing: "-0.8px",
                }}
              >
                Bot<span style={{ color: colors.green }}>Wise</span>
              </span>
            </a>

            <p
              style={{
                color: "#A3A3A3",
                fontFamily: "'Inter Variable', sans-serif",
                fontSize: isMobile ? "13px" : "14px",
                lineHeight: 1.9,
                margin: "22px 0 0",
              }}
            >
              Smarter AI-powered customer conversations. Give your customers
              helpful answers and help your support team work more efficiently.
            </p>
          </motion.div>

          {/* Navigation columns */}
          {Object.entries(footerLinks).map(([heading, links], index) => (
            <motion.div
              key={heading}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={
                shouldReduceMotion ? undefined : { opacity: 1, y: 0 }
              }
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              style={{
                minWidth: 0,
              }}
            >
              <h3
                style={{
                  fontFamily: "'Manrope Variable', sans-serif",
                  fontSize: isMobile ? "14px" : "15px",
                  fontWeight: 700,
                  margin: "5px 0 22px",
                }}
              >
                {heading}
              </h3>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: isMobile ? "13px" : "16px",
                }}
              >
                {links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    style={{
                      color: "#A3A3A3",
                      fontFamily: "'Inter Variable', sans-serif",
                      fontSize: "14px",
                      textDecoration: "none",
                      transition: "color 0.2s ease",
                    }}
                    onMouseEnter={(event) => {
                      event.currentTarget.style.color = "#3ECF8E";
                    }}
                    onMouseLeave={(event) => {
                      event.currentTarget.style.color = "#A3A3A3";
                    }}
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </motion.div>
          ))}

          {/* CTA */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{
              minWidth: 0,
            }}
          >
            <h3
              style={{
                fontFamily: "'Manrope Variable', sans-serif",
                fontSize: isMobile ? "12px" : "14px",
                fontWeight: 700,
                margin: "5px 0 22px",
              }}
            >
              Get started
            </h3>

            <p
              style={{
                color: "#A3A3A3",
                fontFamily: "'Inter Variable', sans-serif",
                fontSize: "14px",
                lineHeight: 1.7,
                margin: "0 0 20px",
              }}
            >
              Ready to improve your customer support?
            </p>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            borderTop: "1px solid #333333",
            paddingTop: isMobile ? "20px" : "24px",
            display: "flex",
            flexDirection: isMobile ? "column" : "row",
            justifyContent: isMobile ? "flex-start" : "space-between",
            alignItems: isMobile ? "flex-start" : "center",
            flexWrap: "wrap",
            gap: "12px",
          }}
        >
          <p
            style={{
              color: "#737373",
              fontFamily: "'Inter Variable', sans-serif",
              fontSize: isMobile ? "11px" : "12px",
              margin: 0,
            }}
          >
            © {new Date().getFullYear()} BotWise. All rights reserved.
          </p>

          <p
            style={{
              color: "#737373",
              fontFamily: "'Inter Variable', sans-serif",
              fontSize: "12px",
              margin: 0,
            }}
          >
            Built for better customer conversations.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
