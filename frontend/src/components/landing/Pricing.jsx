import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";

import { gsap, useGSAP } from "../../animations/gsapConfig";

import { fadeUp, staggerContainer } from "../../animations/animationConfig";

const plans = [
  {
    id: "starter",
    name: "Starter",
    description: "Explore BotWise and get started.",
    monthlyPrice: "Free",
    yearlyPrice: "Free",
    period: "forever",
    label: "GET STARTED",
    highlighted: false,
    features: [
      "Plan limits to be finalized",
      "Feature availability to be confirmed",
      "Usage allowance to be confirmed",
    ],
  },
  {
    id: "growth",
    name: "Growth",
    description: "For businesses ready to grow.",
    monthlyPrice: "Coming soon",
    yearlyPrice: "Coming soon",
    period: "per month",
    label: "CHOOSE GROWTH",
    highlighted: true,
    features: [
      "Plan limits to be finalized",
      "Feature availability to be confirmed",
      "Usage allowance to be confirmed",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    description: "For organizations with custom needs.",
    monthlyPrice: "Custom",
    yearlyPrice: "Custom",
    period: "flexible billing",
    label: "CONTACT US",
    highlighted: false,
    features: [
      "Custom requirements",
      "Pricing to be discussed",
      "Availability to be confirmed",
    ],
  },
];

const styles = {
  section: {
    width: "100%",
    padding: "110px 0",
    background: "#FFFFFF",
    borderTop: "1px solid #E5E7EB",
  },

  container: {
    width: "min(1160px, calc(100% - 48px))",
    margin: "0 auto",
  },

  headingArea: {
    maxWidth: "650px",
    margin: "0 auto 45px",
    textAlign: "center",
  },

  eyebrow: {
    display: "inline-flex",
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
    fontSize: "clamp(32px, 4vw, 47px)",
    fontWeight: 750,
    letterSpacing: "-2px",
    lineHeight: 1.2,
    color: "#1C1C1C",
    margin: "0 0 15px",
  },

  subtitle: {
    fontSize: "14px",
    color: "#737373",
    lineHeight: 1.9,
    margin: 0,
  },

  billingWrapper: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "12px",
    marginBottom: "40px",
  },

  billingButton: {
    position: "relative",
    display: "flex",
    padding: "4px",
    background: "#F0F2F1",
    border: "1px solid #E5E7EB",
    borderRadius: "8px",
  },

  billingOption: {
    position: "relative",
    zIndex: 1,
    border: "none",
    background: "transparent",
    padding: "9px 17px",
    fontFamily: "'Inter Variable', sans-serif",
    fontSize: "12px",
    fontWeight: 600,
    cursor: "pointer",
  },

  cardsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
    alignItems: "stretch",
    gap: "17px",
  },

  card: {
    display: "flex",
    flexDirection: "column",
    minWidth: 0,
    padding: "27px",
    background: "#FFFFFF",
    border: "1px solid #E5E7EB",
    borderRadius: "11px",
  },

  featuredCard: {
    background: "#171717",
    color: "#FFFFFF",
    border: "1px solid #303030",
    boxShadow: "0 12px 35px rgba(0,0,0,0.10)",
  },

  planName: {
    fontFamily: "'Manrope Variable', sans-serif",
    fontSize: "19px",
    fontWeight: 750,
    margin: "0 0 8px",
  },

  description: {
    color: "#737373",
    fontSize: "12px",
    lineHeight: 1.8,
    minHeight: "42px",
    margin: 0,
  },

  priceArea: {
    display: "flex",
    alignItems: "baseline",
    gap: "7px",
    margin: "27px 0",
    minHeight: "43px",
  },

  price: {
    fontFamily: "'Manrope Variable', sans-serif",
    fontSize: "29px",
    fontWeight: 750,
    letterSpacing: "-1px",
  },

  period: {
    fontSize: "11px",
    color: "#737373",
  },

  divider: {
    width: "100%",
    height: "1px",
    background: "#E5E7EB",
    marginBottom: "22px",
  },

  featureList: {
    display: "flex",
    flexDirection: "column",
    gap: "17px",
    padding: 0,
    margin: "0 0 30px",
    listStyle: "none",
  },

  feature: {
    display: "flex",
    alignItems: "flex-start",
    gap: "10px",
    fontSize: "12px",
    lineHeight: 1.6,
    color: "#525252",
  },

  button: {
    width: "100%",
    marginTop: "auto",
    padding: "13px",
    borderRadius: "7px",
    border: "1px solid #E5E7EB",
    background: "#FFFFFF",
    color: "#222222",
    fontSize: "11px",
    fontWeight: 700,
    cursor: "pointer",
    fontFamily: "'Inter Variable', sans-serif",
  },

  featuredButton: {
    background: "#3ECF8E",
    color: "#10251A",
    border: "1px solid #3ECF8E",
  },

  note: {
    textAlign: "center",
    color: "#929292",
    fontSize: "10px",
    lineHeight: 1.8,
    marginTop: "27px",
  },
};

function Pricing() {
  const [billing, setBilling] = useState("monthly");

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

      gsap.from(".pricing-heading", {
        opacity: 0,
        y: 35,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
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
      id="pricing"
      ref={sectionRef}
      style={{
        ...styles.section,
        padding: isMobile
          ? "65px 0 75px"
          : isTablet
            ? "80px 0"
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
        <div
          className="pricing-heading"
          style={{
            ...styles.headingArea,
            marginBottom: isMobile ? "32px" : "45px",
          }}
        >
          <span style={styles.eyebrow}>SIMPLE, TRANSPARENT PRICING</span>

          <h2
            style={{
              ...styles.heading,
              fontSize: isMobile
                ? "clamp(30px, 8vw, 38px)"
                : styles.heading.fontSize,
              letterSpacing: isMobile ? "-1.3px" : "-2px",
            }}
          >
            The right plan for
            <br />
            your next conversation.
          </h2>

          <p style={styles.subtitle}>
            Start exploring BotWise and find the right solution for your
            business as you grow.
          </p>
        </div>

        {/* Billing toggle */}
        <div
          style={{
            ...styles.billingWrapper,
            marginBottom: isMobile ? "28px" : "40px",
          }}
        >
          <div
            style={{
              ...styles.billingButton,
              width: isMobile ? "100%" : "auto",
            }}
          >
            {["monthly", "yearly"].map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setBilling(option)}
                style={{
                  ...styles.billingOption,
                  flex: isMobile ? 1 : "initial",
                  minWidth: isMobile ? "110px" : "auto",
                  color: billing === option ? "#087443" : "#737373",
                }}
              >
                {billing === option && (
                  <motion.span
                    layoutId="billing-active"
                    style={{
                      position: "absolute",
                      inset: 0,
                      background: "#FFFFFF",
                      borderRadius: "6px",
                      zIndex: -1,
                      boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 350,
                      damping: 30,
                    }}
                  />
                )}

                {option === "monthly" ? "Monthly" : "Yearly"}
              </button>
            ))}
          </div>
        </div>

        {/* Pricing cards */}
        <motion.div
          style={{
            ...styles.cardsGrid,
            gridTemplateColumns: isMobile
              ? "minmax(0, 1fr)"
              : isTablet
                ? "repeat(2, minmax(0, 1fr))"
                : "repeat(3, minmax(0, 1fr))",
            gap: isMobile ? "14px" : "17px",
          }}
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {plans.map((plan) => (
            <motion.article
              key={plan.id}
              variants={fadeUp}
              whileHover={shouldReduceMotion ? {} : { y: -6 }}
              transition={{
                duration: 0.25,
                ease: "easeOut",
              }}
              style={{
                ...styles.card,
                padding: isMobile ? "22px" : isTablet ? "23px" : "27px",
                ...(plan.highlighted ? styles.featuredCard : {}),
              }}
            >
              {plan.highlighted && (
                <span
                  style={{
                    color: "#3ECF8E",
                    fontSize: "10px",
                    fontWeight: 700,
                    letterSpacing: "0.8px",
                    marginBottom: "15px",
                  }}
                >
                  MOST POPULAR
                </span>
              )}

              <h3 style={styles.planName}>{plan.name}</h3>

              <p
                style={{
                  ...styles.description,
                  color: plan.highlighted ? "#A3A3A3" : "#737373",
                }}
              >
                {plan.description}
              </p>

              <div
                style={{
                  ...styles.priceArea,
                  margin: isMobile ? "21px 0" : "27px 0",
                  flexWrap: "wrap",
                }}
              >
                <AnimatePresence mode="wait">
                  <motion.span
                    key={`${plan.id}-${billing}`}
                    initial={{
                      opacity: 0,
                      y: 8,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    exit={{
                      opacity: 0,
                      y: -8,
                    }}
                    transition={{ duration: 0.2 }}
                    style={styles.price}
                  >
                    {billing === "monthly"
                      ? plan.monthlyPrice
                      : plan.yearlyPrice}
                  </motion.span>
                </AnimatePresence>

                <span
                  style={{
                    ...styles.period,
                    color: plan.highlighted ? "#A3A3A3" : "#737373",
                  }}
                >
                  {plan.period}
                </span>
              </div>

              <div
                style={{
                  ...styles.divider,
                  background: plan.highlighted ? "#444444" : "#E5E7EB",
                }}
              />

              <ul style={styles.featureList}>
                {plan.features.map((feature, index) => (
                  <li
                    key={index}
                    style={{
                      ...styles.feature,
                      color: plan.highlighted ? "#D4D4D4" : "#525252",
                    }}
                  >
                    <span style={{ color: "#16A36A" }}>✓</span>
                    {feature}
                  </li>
                ))}
              </ul>

              <button
                type="button"
                style={{
                  ...styles.button,
                  ...(plan.highlighted ? styles.featuredButton : {}),
                }}
                onClick={() => {
                  document.getElementById("contact")?.scrollIntoView({
                    behavior: "smooth",
                  });
                }}
              >
                {plan.label}
                {" →"}
              </button>
            </motion.article>
          ))}
        </motion.div>

        <p style={styles.note}>
          Pricing and plan entitlements are illustrative placeholders. Final
          subscription details will be connected to BotWise's actual
          subscription configuration.
        </p>
      </div>
    </section>
  );
}

export default Pricing;
