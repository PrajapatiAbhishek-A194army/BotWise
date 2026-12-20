import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

import { gsap, useGSAP } from "../../animations/gsapConfig";

import {
  fadeUp,
  staggerContainer,
  cardReveal,
} from "../../animations/animationConfig";

const colors = {
  green: "#3ECF8E",
  primary: "#0E7E4E",
  background: "#F8FAF9",
  dark: "#171717",
  border: "#E5E7EB",
  muted: "#737373",
};

const steps = [
  {
    number: "01",
    icon: "01",
    title: "Create your chatbot",
    description:
      "Start by creating a chatbot for your business. Give it a name and configure its basic settings.",
    detail: "Set up your workspace",
  },
  {
    number: "02",
    icon: "02",
    title: "Add your knowledge",
    description:
      "Upload company documents, add frequently asked questions, and provide the information your chatbot needs.",
    detail: "Build your knowledge base",
  },
  {
    number: "03",
    icon: "03",
    title: "Customize and test",
    description:
      "Personalize your chatbot's appearance and behaviour, then test its answers before publishing.",
    detail: "Make it yours",
  },
  {
    number: "04",
    icon: "04",
    title: "Deploy anywhere",
    description:
      "Connect your chatbot to your business website and start helping visitors with intelligent conversations.",
    detail: "Go live on your website",
  },
];

const styles = {
  section: {
    width: "100%",
    padding: "105px 0 110px",
    background: "#FFFFFF",
    borderTop: `1px solid ${colors.border}`,
  },

  container: {
    width: "min(1160px, calc(100% - 48px))",
    margin: "0 auto",
  },

  headingArea: {
    maxWidth: "680px",
    margin: "0 auto 58px",
    textAlign: "center",
  },

  eyebrow: {
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    padding: "7px 12px",
    borderRadius: "30px",
    border: "1px solid #CDEEDD",
    background: "#E8F8EF",
    color: "#087443",
    fontSize: "10px",
    fontWeight: 700,
    letterSpacing: "1px",
    marginBottom: "19px",
  },

  title: {
    fontFamily: "'Manrope Variable', sans-serif",
    fontSize: "clamp(32px, 4vw, 48px)",
    lineHeight: 1.2,
    letterSpacing: "-2px",
    fontWeight: 750,
    margin: "0 0 17px",
    color: "#1C1C1C",
  },

  subtitle: {
    fontSize: "14px",
    lineHeight: 1.9,
    color: "#737373",
    maxWidth: "560px",
    margin: "0 auto",
  },

  showcase: {
    background: colors.dark,
    border: "1px solid #303030",
    borderRadius: "14px",
    padding: "25px",
    color: "#FFFFFF",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
    alignItems: "center",
    gap: "35px",
    marginBottom: "65px",
  },

  showcaseContent: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "17px",
  },

  showcaseLabel: {
    color: colors.green,
    fontSize: "10px",
    fontWeight: 700,
    letterSpacing: "1px",
  },

  showcaseTitle: {
    fontFamily: "'Manrope Variable', sans-serif",
    fontSize: "clamp(24px, 3vw, 35px)",
    lineHeight: 1.3,
    letterSpacing: "-1.3px",
    fontWeight: 700,
    margin: 0,
  },

  showcaseDescription: {
    fontSize: "12px",
    lineHeight: 1.9,
    color: "#B3B3B3",
    maxWidth: "420px",
    margin: 0,
  },

  showcaseBadge: {
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    background: "#203B2D",
    color: colors.green,
    padding: "9px 12px",
    borderRadius: "6px",
    fontSize: "10px",
    fontWeight: 600,
  },

  productWindow: {
    background: "#222222",
    border: "1px solid #3B3B3B",
    borderRadius: "9px",
    overflow: "hidden",
    minWidth: 0,
  },

  windowHeader: {
    height: "43px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 13px",
    borderBottom: "1px solid #383838",
  },

  windowDots: {
    display: "flex",
    gap: "5px",
  },

  dot: {
    width: "7px",
    height: "7px",
    background: "#666666",
    borderRadius: "50%",
  },

  windowLabel: {
    color: "#A3A3A3",
    fontSize: "9px",
  },

  windowBody: {
    padding: "18px",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },

  sourceRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "8px",
    padding: "12px",
    background: "#2C2C2C",
    border: "1px solid #414141",
    borderRadius: "6px",
    fontSize: "10px",
    color: "#E5E5E5",
  },

  sourceStatus: {
    color: colors.green,
    fontSize: "9px",
    whiteSpace: "nowrap",
  },

  sourceFooter: {
    padding: "11px",
    background: "#193D2C",
    color: colors.green,
    borderRadius: "6px",
    textAlign: "center",
    fontSize: "10px",
    fontWeight: 600,
  },

  workflowHeading: {
    fontFamily: "'Manrope Variable', sans-serif",
    fontSize: "23px",
    fontWeight: 750,
    letterSpacing: "-0.7px",
    margin: "0 0 27px",
  },

  stepsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 230px), 1fr))",
    gap: "15px",
  },

  step: {
    padding: "24px 21px",
    border: `1px solid ${colors.border}`,
    borderRadius: "9px",
    background: "#FFFFFF",
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "15px",
    transition: "border-color 180ms ease, transform 180ms ease",
  },

  stepNumber: {
    width: "38px",
    height: "38px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "8px",
    background: "#E8F8EF",
    color: "#087443",
    fontFamily: "'Manrope Variable', sans-serif",
    fontSize: "13px",
    fontWeight: 800,
  },

  stepTitle: {
    fontFamily: "'Manrope Variable', sans-serif",
    fontSize: "16px",
    fontWeight: 750,
    letterSpacing: "-0.3px",
    margin: 0,
  },

  stepDescription: {
    fontSize: "12px",
    lineHeight: 1.9,
    color: colors.muted,
    margin: 0,
  },

  stepDetail: {
    fontSize: "10px",
    fontWeight: 600,
    color: colors.primary,
    marginTop: "auto",
  },
};

function HowItWorks() {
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

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: ".how-preview",
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });

      timeline.from(".how-preview", {
        opacity: 0,
        y: 65,
        scale: 0.97,
        duration: 0.9,
        ease: "power3.out",
      });

      timeline.from(
        ".how-preview-row",
        {
          opacity: 0,
          x: 25,
          stagger: 0.15,
          duration: 0.5,
          ease: "power2.out",
        },
        "-=0.4",
      );
    },
    {
      scope: sectionRef,
      dependencies: [shouldReduceMotion],
    },
  );
  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      style={{
        ...styles.section,
        padding: isMobile
          ? "65px 0 70px"
          : isTablet
            ? "80px 0 85px"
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
        {/* Section heading */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          style={{
            ...styles.headingArea,
            marginBottom: isMobile ? "35px" : isTablet ? "45px" : "58px",
          }}
        >
          <motion.div variants={fadeUp} style={styles.eyebrow}>
            HOW IT WORKS
          </motion.div>

          <motion.h2
            variants={fadeUp}
            style={{
              ...styles.heading,
              fontSize: isMobile
                ? "clamp(30px, 8vw, 38px)"
                : styles.title.fontSize,
              letterSpacing: isMobile ? "-1.3px" : "-2px",
            }}
          >
            From knowledge to
            <br />
            conversations.
          </motion.h2>

          <motion.p variants={fadeUp} style={styles.subtitle}>
            Everything you need to create an AI-powered customer support
            experience, from your first upload to your first customer
            conversation.
          </motion.p>
        </motion.div>

        {/* Product showcase */}
        <div
          style={{
            ...styles.showcase,
            padding: isMobile ? "18px" : isTablet ? "21px" : "25px",
            gap: isMobile ? "25px" : "35px",
            marginBottom: isMobile ? "42px" : "65px",
            gridTemplateColumns: isTablet
              ? "minmax(0, 1fr)"
              : styles.showcase.gridTemplateColumns,
          }}
          className="how-preview"
        >
          <div style={styles.showcaseContent}>
            <span style={styles.showcaseLabel}>
              ONE PLATFORM. YOUR BUSINESS KNOWLEDGE.
            </span>

            <h3 style={styles.showcaseTitle}>
              Your knowledge powers every conversation.
            </h3>

            <p style={styles.showcaseDescription}>
              Bring your company's documents and frequently asked questions
              together. BotWise uses your knowledge sources to help answer
              customer questions.
            </p>

            <div style={styles.showcaseBadge}>
              <span>●</span>
              Your knowledge. Your chatbot.
            </div>
          </div>

          {/* Product interface illustration */}
          <div style={styles.productWindow}>
            <div style={styles.windowHeader}>
              <div style={styles.windowDots}>
                {[1, 2, 3].map((item) => (
                  <span key={item} style={styles.dot} />
                ))}
              </div>

              <span style={styles.windowLabel}>BotWise / Knowledge</span>
            </div>

            <div
              style={{
                ...styles.windowBody,
                padding: isMobile ? "12px" : "18px",
              }}
            >
              <div
                style={{
                  fontFamily: "'Manrope Variable', sans-serif",
                  fontSize: "15px",
                  fontWeight: 750,
                  marginBottom: "3px",
                }}
              >
                Knowledge sources
              </div>

              <div
                style={{
                  fontSize: "10px",
                  color: "#A3A3A3",
                  marginBottom: "5px",
                }}
              >
                Manage your chatbot's information.
              </div>

              <div style={styles.sourceRow} className="how-preview-row">
                <span>▤ Company handbook.pdf</span>
                <span style={styles.sourceStatus}>● Ready</span>
              </div>

              <div style={styles.sourceRow} className="how-preview-row">
                <span>▤ Frequently asked questions</span>
                <span style={styles.sourceStatus}>● Ready</span>
              </div>

              <div style={styles.sourceRow} className="how-preview-row">
                <span>▤ Product information.txt</span>
                <span style={styles.sourceStatus}>● Ready</span>
              </div>

              <div style={styles.sourceFooter}>Knowledge sources connected</div>
            </div>
          </div>
        </div>

        {/* Workflow steps */}
        <h3
          style={{
            ...styles.workflowHeading,
            fontSize: isMobile ? "20px" : "23px",
            marginBottom: isMobile ? "20px" : "27px",
          }}
        >
          Four simple steps to get started.
        </h3>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.2,
          }}
          style={{
            ...styles.stepsGrid,
            gridTemplateColumns: isMobile
              ? "minmax(0, 1fr)"
              : isTablet
                ? "repeat(2, minmax(0, 1fr))"
                : styles.stepsGrid.gridTemplateColumns,
            gap: isMobile ? "12px" : "15px",
          }}
        >
          {steps.map((step) => (
            <motion.article
              key={step.number}
              variants={cardReveal}
              whileHover={shouldReduceMotion ? {} : { y: -5 }}
              transition={{
                duration: 0.3,
                ease: "easeOut",
              }}
              style={{
                ...styles.step,
                padding: isMobile ? "20px 18px" : "24px 21px",
              }}
            >
              <div style={styles.stepNumber}>{step.number}</div>

              <h4 style={styles.stepTitle}>{step.title}</h4>

              <p style={styles.stepDescription}>{step.description}</p>

              <span style={styles.stepDetail}>{step.detail} →</span>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default HowItWorks;
