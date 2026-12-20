import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

import { gsap, useGSAP } from "../../animations/gsapConfig";

import {
  fadeUp,
  staggerContainer,
  cardReveal,
} from "../../animations/animationConfig";

const features = [
  {
    number: "02",
    symbol: "✳",
    title: "Intelligent AI responses",
    description:
      "Give customers helpful answers grounded in your company's knowledge. Keep conversations relevant to the information you provide.",
    detail: "Knowledge-powered conversations",
    type: "ai",
  },
  {
    number: "03",
    symbol: "◈",
    title: "Chatbot customization",
    description:
      "Customize your chatbot's identity, appearance and behaviour to match your business.",
    detail: "Make it yours",
    type: "custom",
  },
  {
    number: "04",
    symbol: "⌘",
    title: "Website integration",
    description:
      "Integrate your chatbot into your company website with an embeddable chat experience.",
    detail: "Connect your website",
    type: "integration",
  },
  {
    number: "05",
    symbol: "▤",
    title: "Conversation management",
    description:
      "Review conversations, explore customer feedback and identify questions your chatbot could not answer.",
    detail: "Stay in control",
    type: "conversation",
  },
  {
    number: "06",
    symbol: "↗",
    title: "Analytics and reports",
    description:
      "Understand chatbot activity through conversation insights and reporting.",
    detail: "Measure performance",
    type: "analytics",
  },
];

const styles = {
  section: {
    width: "100%",
    padding: "105px 0 115px",
    background: "#F8FAF9",
    borderTop: "1px solid #E5E7EB",
  },

  container: {
    width: "min(1160px, calc(100% - 48px))",
    margin: "0 auto",
  },

  headingArea: {
    maxWidth: "680px",
    margin: "0 auto 55px",
    textAlign: "center",
  },

  eyebrow: {
    display: "inline-flex",
    alignItems: "center",
    padding: "7px 12px",
    borderRadius: "30px",
    background: "#E8F8EF",
    border: "1px solid #CDEEDD",
    color: "#087443",
    fontSize: "10px",
    fontWeight: 700,
    letterSpacing: "1px",
    marginBottom: "18px",
  },

  heading: {
    fontFamily: "'Manrope Variable', sans-serif",
    fontSize: "clamp(32px, 4vw, 48px)",
    lineHeight: 1.2,
    letterSpacing: "-2px",
    fontWeight: 750,
    color: "#1C1C1C",
    margin: "0 0 15px",
  },

  subtitle: {
    maxWidth: "550px",
    margin: "0 auto",
    color: "#737373",
    fontSize: "14px",
    lineHeight: 1.9,
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))",
    gap: "16px",
  },

  card: {
    position: "relative",
    minWidth: 0,
    minHeight: "255px",
    padding: "25px",
    background: "#FFFFFF",
    border: "1px solid #E5E7EB",
    borderRadius: "10px",
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "14px",
    transition: "border-color 180ms ease, transform 180ms ease",
  },

  cardNumber: {
    fontSize: "10px",
    fontWeight: 700,
    color: "#159B62",
    letterSpacing: "0.7px",
  },

  symbol: {
    width: "39px",
    height: "39px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "#E8F8EF",
    color: "#087443",
    borderRadius: "8px",
    fontSize: "21px",
  },

  cardTitle: {
    fontFamily: "'Manrope Variable', sans-serif",
    fontSize: "17px",
    fontWeight: 750,
    letterSpacing: "-0.4px",
    color: "#202020",
    margin: 0,
  },

  cardDescription: {
    color: "#737373",
    fontSize: "12px",
    lineHeight: 1.9,
    margin: 0,
  },

  cardDetail: {
    color: "#087443",
    fontSize: "10px",
    fontWeight: 650,
    marginTop: "auto",
  },

  knowledgeCard: {
    gridColumn: "1 / -1",
    minHeight: "310px",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
    alignItems: "center",
    gap: "35px",
    padding: "32px",
    background: "#171717",
    border: "1px solid #303030",
    borderRadius: "10px",
    color: "#FFFFFF",
    overflow: "hidden",
  },

  knowledgeContent: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "15px",
  },

  knowledgeLabel: {
    color: "#3ECF8E",
    fontSize: "10px",
    fontWeight: 700,
    letterSpacing: "1px",
  },

  knowledgeTitle: {
    fontFamily: "'Manrope Variable', sans-serif",
    fontSize: "clamp(24px, 3vw, 34px)",
    fontWeight: 750,
    lineHeight: 1.3,
    letterSpacing: "-1.2px",
    margin: 0,
  },

  knowledgeDescription: {
    fontSize: "12px",
    color: "#A3A3A3",
    lineHeight: 1.9,
    maxWidth: "420px",
    margin: 0,
  },

  knowledgePreview: {
    padding: "19px",
    border: "1px solid #383838",
    background: "#222222",
    borderRadius: "9px",
    display: "flex",
    flexDirection: "column",
    gap: "13px",
  },

  previewTitle: {
    fontFamily: "'Manrope Variable', sans-serif",
    fontSize: "15px",
    fontWeight: 750,
    margin: 0,
  },

  previewDescription: {
    fontSize: "10px",
    color: "#A3A3A3",
  },

  source: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "10px",
    padding: "12px",
    background: "#2C2C2C",
    border: "1px solid #404040",
    borderRadius: "6px",
    fontSize: "10px",
    color: "#E5E5E5",
  },

  sourceStatus: {
    color: "#3ECF8E",
    whiteSpace: "nowrap",
    fontSize: "9px",
  },

  sourceFooter: {
    background: "#193D2C",
    color: "#3ECF8E",
    borderRadius: "5px",
    padding: "10px",
    fontSize: "10px",
    textAlign: "center",
    fontWeight: 600,
  },
};

function Features() {
  const sectionRef = useRef(null);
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
  useGSAP(
    () => {
      if (shouldReduceMotion) return;

      gsap.from(".feature-knowledge-preview", {
        opacity: 0,
        x: 45,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".feature-knowledge-card",
          start: "top 78%",
          toggleActions: "play none none reverse",
        },
      });

      gsap.from(".feature-source-row", {
        opacity: 0,
        y: 15,
        stagger: 0.12,
        duration: 0.45,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".feature-knowledge-card",
          start: "top 70%",
          toggleActions: "play none none reverse",
        },
      });
    },
    {
      scope: sectionRef,
      dependencies: [shouldReduceMotion],
    },
  );
  return (
    <section
      id="features"
      ref={sectionRef}
      style={{
        ...styles.section,
        padding: isMobile
          ? "65px 0 75px"
          : isTablet
            ? "80px 0 90px"
            : styles.section.padding,
      }}
    >
      <div
        style={{
          ...styles.container,
          width: isMobile
            ? "calc(100% - 32px)"
            : isTablet
              ? "calc(100% - 40px)"
              : styles.container.width,
        }}
      >
        {/* Heading */}
        <motion.div
          style={{
            ...styles.headingArea,
            marginBottom: isMobile ? "35px" : isTablet ? "45px" : "55px",
          }}
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
        >
          <motion.div variants={fadeUp} style={styles.eyebrow}>
            WHAT BOTWISE OFFERS
          </motion.div>

          <motion.h2
            variants={fadeUp}
            style={{
              ...styles.heading,
              fontSize: isMobile
                ? "clamp(30px, 8vw, 38px)"
                : styles.heading.fontSize,
              letterSpacing: isMobile ? "-1.3px" : "-2px",
            }}
          >
            Everything you need.
            <br />
            One intelligent platform.
          </motion.h2>

          <motion.p variants={fadeUp} style={styles.subtitle}>
            From organizing your business knowledge to managing customer
            conversations, BotWise brings everything together in one place.
          </motion.p>
        </motion.div>

        {/* Bento grid */}
        <div
          style={{
            ...styles.grid,
            gridTemplateColumns: isMobile
              ? "minmax(0, 1fr)"
              : isTablet
                ? "repeat(2, minmax(0, 1fr))"
                : styles.grid.gridTemplateColumns,
            gap: isMobile ? "12px" : "16px",
          }}
        >
          {/* Feature 01: Knowledge base */}
          <article
            style={{
              ...styles.knowledgeCard,
              gridTemplateColumns: isTablet
                ? "minmax(0, 1fr)"
                : styles.knowledgeCard.gridTemplateColumns,
              padding: isMobile ? "19px" : isTablet ? "25px" : "32px",
              gap: isMobile ? "22px" : "28px",
              minHeight: "auto",
            }}
            className="feature-knowledge-card"
          >
            <div style={styles.knowledgeContent}>
              <span style={styles.knowledgeLabel}>
                01 / KNOWLEDGE MANAGEMENT
              </span>

              <h3
                style={{
                  ...styles.knowledgeTitle,
                  fontSize: isMobile ? "25px" : styles.knowledgeTitle.fontSize,
                  letterSpacing: isMobile ? "-0.8px" : "-1.2px",
                }}
              >
                Your business knowledge. One intelligent source.
              </h3>

              <p style={styles.knowledgeDescription}>
                Bring your company's information together. Upload documents, add
                questions and answers, or provide text to build your chatbot's
                knowledge base.
              </p>

              <span
                style={{
                  color: "#3ECF8E",
                  fontSize: "11px",
                  fontWeight: 600,
                }}
              >
                Build your knowledge base →
              </span>
            </div>

            <div
              style={{
                ...styles.knowledgePreview,
                padding: isMobile ? "13px" : "19px",
                minWidth: 0,
                width: "100%",
                boxSizing: "border-box",
              }}
              className="feature-knowledge-preview"
            >
              <div>
                <h4 style={styles.previewTitle}>Knowledge sources</h4>

                <p style={styles.previewDescription}>
                  Manage information for your chatbot.
                </p>
              </div>

              <div
                style={{
                  ...styles.source,
                  flexWrap: "wrap",
                  padding: isMobile ? "10px" : "12px",
                }}
              >
                <span>▤ Documents</span>
                <span style={styles.sourceStatus}>Available</span>
              </div>

              <div style={styles.source}>
                <span>▤ Questions & answers</span>
                <span style={styles.sourceStatus}>Available</span>
              </div>

              <div style={styles.source}>
                <span>▤ Custom text</span>
                <span style={styles.sourceStatus}>Available</span>
              </div>

              <div style={styles.sourceFooter}>
                Your knowledge, organized in one place.
              </div>
            </div>
          </article>

          {/* Remaining features */}
          {features.map((feature) => (
            <motion.article
              key={feature.number}
              variants={cardReveal}
              initial="hidden"
              whileInView="visible"
              viewport={{
                once: true,
                amount: 0.2,
              }}
              whileHover={shouldReduceMotion ? {} : { y: -5 }}
              transition={{
                duration: 0.3,
                ease: "easeOut",
              }}
              style={{
                ...styles.card,
                minHeight: isMobile ? "220px" : "255px",
                padding: isMobile ? "21px" : "25px",
              }}
            >
              <span style={styles.cardNumber}>{feature.number} / FEATURE</span>

              <div style={styles.symbol}>{feature.symbol}</div>

              <h3 style={styles.cardTitle}>{feature.title}</h3>

              <p style={styles.cardDescription}>{feature.description}</p>

              <span style={styles.cardDetail}>{feature.detail} →</span>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Features;
