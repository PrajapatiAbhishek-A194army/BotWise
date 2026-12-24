import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

import { gsap, useGSAP } from "../../animations/gsapConfig";

import { fadeUp, staggerContainer } from "../../animations/animationConfig";
const colors = {
  green: "#3ECF8E",
  primary: "#0E7E4E",
  dark: "#171717",
  muted: "#A3A3A3",
};

const styles = {
  section: {
    width: "min(1160px, calc(100% - 40px))",
    margin: "0 auto",
    padding: "clamp(65px, 9vw, 105px) 0 clamp(70px, 9vw, 115px)",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 430px), 1fr))",
    alignItems: "center",
    gap: "clamp(38px, 6vw, 64px)",
    minWidth: 0,
  },

  content: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
  },

  eyebrow: {
    display: "inline-flex",
    alignItems: "center",
    gap: "9px",
    padding: "8px 13px",
    border: "1px solid #CDEEDD",
    background: "#E8F8EF",
    color: "#087443",
    borderRadius: "30px",
    fontSize: "11px",
    fontWeight: 600,
    marginBottom: "26px",
  },

  eyebrowDot: {
    width: "9px",
    height: "9px",
    borderRadius: "50%",
    background: colors.green,
    boxShadow: "0 0 0 3px rgba(62,207,142,0.15)",
  },

  heading: {
    fontFamily: "'Manrope Variable', sans-serif",
    fontSize: "clamp(36px, 5.2vw, 65px)",
    lineHeight: 1.12,
    letterSpacing: "clamp(-3px, -0.25vw, -1px)",
    fontWeight: 750,
    color: "#1C1C1C",
    margin: "0 0 24px",
    maxWidth: "100%",
  },

  highlight: {
    color: "#159B62",
  },

  description: {
    maxWidth: "475px",
    fontSize: "15px",
    lineHeight: 1.9,
    color: "#666666",
    margin: "0 0 30px",
  },

  actions: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    flexWrap: "wrap",
    marginBottom: "25px",
  },

  primaryButton: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "9px",
    padding: "13px 19px",
    borderRadius: "7px",
    background: colors.primary,
    color: "#FFFFFF",
    border: "1px solid transparent",
    fontSize: "13px",
    fontWeight: 600,
    textDecoration: "none",
  },

  secondaryButton: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "13px 19px",
    borderRadius: "7px",
    background: "#FFFFFF",
    color: "#1C1C1C",
    border: "1px solid #E5E7EB",
    fontSize: "13px",
    fontWeight: 600,
    textDecoration: "none",
  },

  supportingText: {
    fontSize: "11px",
    color: "#888888",
  },

  preview: {
    minWidth: 0,
    width: "100%",
    boxSizing: "border-box",
    padding: "clamp(13px, 2vw, 21px)",
    borderRadius: "14px",
    background: colors.dark,
    border: "1px solid #303030",
    boxShadow: "0 28px 75px rgba(0,0,0,0.13)",
    color: "#FFFFFF",
  },

  previewHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "10px",
    paddingBottom: "18px",
    borderBottom: "1px solid #343434",
  },

  previewBrand: {
    fontFamily: "'Manrope Variable', sans-serif",
    fontSize: "14px",
    fontWeight: 750,
  },

  online: {
    fontSize: "10px",
    color: colors.green,
    background: "#193D2C",
    padding: "7px 10px",
    borderRadius: "20px",
  },

  previewLayout: {
    display: "grid",
    gridTemplateColumns: "105px minmax(0, 1fr)",
    gap: "16px",
    paddingTop: "21px",
    minWidth: 0,
  },

  sidebar: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },

  sidebarItem: {
    padding: "9px 8px",
    fontSize: "10px",
    color: "#A3A3A3",
    borderRadius: "5px",
  },

  sidebarActive: {
    background: "#203B2D",
    color: colors.green,
  },

  dashboard: {
    minWidth: 0,
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  },

  dashboardTitle: {
    fontFamily: "'Manrope Variable', sans-serif",
    fontSize: "clamp(16px, 2vw, 19px)",
    fontWeight: 750,
    margin: "0 0 5px",
  },

  dashboardDescription: {
    fontSize: "10px",
    color: colors.muted,
  },

  stats: {
    display: "grid",
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
    gap: "10px",
  },

  stat: {
    padding: "13px",
    border: "1px solid #363636",
    background: "#222222",
    borderRadius: "8px",
    minWidth: 0,
  },

  statLabel: {
    fontSize: "10px",
    color: colors.muted,
    marginBottom: "9px",
  },

  statValue: {
    fontFamily: "'Manrope Variable', sans-serif",
    fontSize: "22px",
    fontWeight: 750,
  },

  knowledge: {
    padding: "14px",
    background: "#222222",
    border: "1px solid #363636",
    borderRadius: "8px",
  },

  knowledgeHeading: {
    fontFamily: "'Manrope Variable', sans-serif",
    fontSize: "11px",
    fontWeight: 600,
    marginBottom: "12px",
  },

  knowledgeItem: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: "8px",
    padding: "10px 0",
    borderTop: "1px solid #363636",
    fontSize: "10px",
    color: "#D4D4D4",
  },

  knowledgeStatus: {
    color: colors.green,
    fontSize: "9px",
    whiteSpace: "nowrap",
  },

  chat: {
    padding: "14px",
    background: "#222222",
    border: "1px solid #363636",
    borderRadius: "8px",
  },

  chatHeading: {
    color: colors.green,
    fontSize: "10px",
    fontWeight: 650,
    marginBottom: "12px",
  },

  chatMessage: {
    padding: "11px",
    background: "#303030",
    borderRadius: "7px",
    fontSize: "10px",
    color: "#E5E5E5",
    lineHeight: 1.8,
  },
};

function Hero() {
  const previewRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 600px)");

    const handleScreenChange = (event) => {
      setIsMobile(event.matches);
    };

    setIsMobile(mediaQuery.matches);

    mediaQuery.addEventListener("change", handleScreenChange);

    return () => {
      mediaQuery.removeEventListener("change", handleScreenChange);
    };
  }, []);
  useGSAP(
    () => {
      if (shouldReduceMotion) {
        gsap.set(previewRef.current, {
          clearProps: "all",
        });
        return;
      }

      const timeline = gsap.timeline({
        delay: 0.5,
      });

      timeline.fromTo(
        previewRef.current,
        {
          opacity: 0,
          x: 65,
          scale: 0.96,
        },
        {
          opacity: 1,
          x: 0,
          scale: 1,
          duration: 1.1,
          ease: "power3.out",
        },
      );

      timeline.to(previewRef.current, {
        y: -10,
        duration: 1.0,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        force3D: true,
      });
    },
    {
      scope: previewRef,
      dependencies: [shouldReduceMotion],
    },
  );
  const sidebarItems = [
    "Overview",
    "Knowledge",
    "Chatbots",
    "Conversations",
    "Analytics",
    "Settings",
  ];

  return (
    <section style={styles.section} id="home">
      {/* Left: Hero content */}
      <motion.div
        style={styles.content}
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >

        <motion.h1 variants={fadeUp} style={styles.heading}>
          Your business knowledge.
          <br />
          One <span style={styles.highlight}>intelligent</span>
          <br />
          chatbot.
        </motion.h1>

        <motion.p variants={fadeUp} style={styles.description}>
          Turn your company's knowledge into intelligent AI conversations. Train
          your chatbot with your own data, customize its behaviour, and bring
          smarter customer support to your website.
        </motion.p>

        <motion.div variants={fadeUp} style={styles.actions}>
          <a href="/company/register" style={styles.primaryButton}>
            Create your chatbot <span>→</span>
          </a>

          <a href="#how-it-works" style={styles.secondaryButton}>
            Explore how it works
          </a>
        </motion.div>

        <motion.p variants={fadeUp} style={styles.supportingText}>
          Built for businesses that want smarter customer conversations.
        </motion.p>
      </motion.div>

      {/* Right: Product preview */}
      <div ref={previewRef} style={styles.preview}>
        <div style={styles.previewHeader}>
          <span style={styles.previewBrand}>BotWise Studio</span>
          <span style={styles.online}>● System online</span>
        </div>

        <div
          style={{
            ...styles.previewLayout,
            gridTemplateColumns: isMobile
              ? "minmax(0, 1fr)"
              : "105px minmax(0, 1fr)",
          }}
        >
          {!isMobile && (
            <aside style={styles.sidebar}>
              {sidebarItems.map((item, index) => (
                <div
                  key={item}
                  style={{
                    ...styles.sidebarItem,
                    ...(index === 0 ? styles.sidebarActive : {}),
                  }}
                >
                  {item}
                </div>
              ))}
            </aside>
          )}

          <div style={styles.dashboard}>
            <div>
              <h2 style={styles.dashboardTitle}>Welcome back!</h2>
              <span style={styles.dashboardDescription}>
                Here's an overview of your chatbot.
              </span>
            </div>

            <div style={styles.stats}>
              <div style={styles.stat}>
                <div style={styles.statLabel}>Conversations</div>
                <div style={styles.statValue}>1,284</div>
              </div>

              <div style={styles.stat}>
                <div style={styles.statLabel}>Resolution rate</div>
                <div style={styles.statValue}>94.8%</div>
              </div>
            </div>

            <div style={styles.knowledge}>
              <div style={styles.knowledgeHeading}>Knowledge sources</div>

              <div style={styles.knowledgeItem}>
                <span>Company documentation</span>
                <span style={styles.knowledgeStatus}>● Ready</span>
              </div>

              <div style={styles.knowledgeItem}>
                <span>Frequently asked questions</span>
                <span style={styles.knowledgeStatus}>● Ready</span>
              </div>
            </div>

            <div style={styles.chat}>
              <div style={styles.chatHeading}>BOTWISE AI ASSISTANT</div>

              <div style={styles.chatMessage}>
                Hello! How can I help you today?
                <br />
                <br />I can answer questions using your company's knowledge
                base.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
