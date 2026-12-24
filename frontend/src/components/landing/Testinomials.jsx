import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { gsap, useGSAP } from "../../animations/gsapConfig";
const arrowButton = {
  width: "46px",
  height: "46px",
  borderRadius: "50%",
  border: "1px solid #E5E5E5",
  background: "#FFFFFF",
  color: "#171717",
  fontSize: "22px",
  cursor: "pointer",
  display: "grid",
  placeItems: "center",
};
const testimonials = [
  {
    id: 1,
    quote:
      "BotWise cut our first-response time from 4 hours to under 30 seconds. It handles 70% of routine billing and setup questions automatically, freeing our team to focus on complex technical issues.",
    name: "Elena Rostova",
    role: "Head of Customer Experience · CloudScale",
    initials: "ER",
  },
  {
    id: 2,
    quote:
      "Setting up the knowledge base took less than an afternoon. Within the first month, our support ticket backlog dropped by 45% without adding a single new hire.",
    name: "Marcus Vance",
    role: "VP of Operations · FinLedger",
    initials: "MV",
  },
  {
    id: 3,
    quote:
      "Unlike older rule-based chatbots that frustrated our users, BotWise actually understands context and hands off to human agents seamlessly with full conversation history intact.",
    name: "Priya Nair",
    role: "Customer Support Manager · ShipSwift",
    initials: "PN",
  },
  {
    id: 4,
    quote:
      "Our CSAT score jumped from 84% to 93% after deploying BotWise across our web app and Help Center. Customers get accurate answers at 2 AM just as easily as at 2 PM.",
    name: "David Lindqvist",
    role: "Product Lead · MetricFlow",
    initials: "DL",
  },
  {
    id: 5,
    quote:
      "The ROI was clear in week two. BotWise deflected over 1,200 repetitive tier-1 tickets last month alone while keeping our brand voice consistent.",
    name: "Sarah Jenkins",
    role: "Director of Client Success · VerveHR",
    initials: "SJ",
  },
];

function Testimonials() {
  const sectionRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const sliderRef = useRef(null);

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
  const scrollSlider = (direction) => {
    if (!sliderRef.current) return;

    sliderRef.current.scrollBy({
      left: direction * sliderRef.current.clientWidth * 0.8,
      behavior: "smooth",
    });
  };

  useGSAP(
    () => {
      if (shouldReduceMotion) return;

      gsap.from(".testimonial-heading", {
        opacity: 0,
        y: 35,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".testimonials-section",
          start: "top 78%",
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
      id="testimonials"
      ref={sectionRef}
      className="testimonials-section"
      style={{
        background: "#FFFFFF",
        padding: isMobile ? "65px 0 75px" : isTablet ? "80px 0" : "110px 7%",
        color: "#171717",
        width: "100%",
        boxSizing: "border-box",
        overflow: "hidden",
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
        {/* Section heading */}
        <div
          className="testimonial-heading"
          style={{
            textAlign: "center",
            maxWidth: "650px",
            margin: isMobile ? "0 auto 35px" : "0 auto 45px",
          }}
        >
          <span
            style={{
              color: "#23966B",
              fontSize: "13px",
              fontWeight: 700,
              letterSpacing: "1.5px",
              textTransform: "uppercase",
              fontFamily: "'Inter Variable', sans-serif",
            }}
          >
            Customer stories
          </span>

          <h2
            style={{
              fontFamily: "'Manrope Variable', sans-serif",
              fontWeight: 700,
              lineHeight: 1.2,
              margin: "16px 0",
              fontSize: isMobile
                ? "clamp(30px, 8vw, 38px)"
                : "clamp(32px, 4vw, 46px)",
              letterSpacing: isMobile ? "-1px" : "-1.5px",
            }}
          >
            Better conversations start here.
          </h2>

          <p
            style={{
              fontFamily: "'Inter Variable', sans-serif",
              fontSize: isMobile ? "14px" : "16px",
              lineHeight: 1.7,
              color: "#737373",
              margin: 0,
            }}
          >
            A dedicated space to share how businesses use BotWise to improve
            their customer support experience.
          </p>
        </div>

        {/* Testimonial cards */}

        {/* Slider controls */}
        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            gap: "10px",
            marginBottom: isMobile ? "16px" : "24px",
          }}
        >
          <button
            onClick={() => scrollSlider(-1)}
            aria-label="Previous testimonials"
            style={{
              ...arrowButton,
              width: isMobile ? "40px" : "46px",
              height: isMobile ? "40px" : "46px",
              fontSize: isMobile ? "19px" : "22px",
            }}
          >
            ←
          </button>

          <button
            onClick={() => scrollSlider(1)}
            aria-label="Next testimonials"
            style={{
              ...arrowButton,
              width: isMobile ? "40px" : "46px",
              height: isMobile ? "40px" : "46px",
              fontSize: isMobile ? "19px" : "22px",
            }}
          >
            →
          </button>
        </div>

        {/* Horizontal slider */}
        <div
          ref={sliderRef}
          style={{
            display: "flex",
            gap: isMobile ? "14px" : "24px",
            overflowX: "auto",
            overflowY: "hidden",
            scrollSnapType: "x mandatory",
            scrollBehavior: "smooth",
            WebkitOverflowScrolling: "touch",
            overscrollBehaviorX: "contain",
            padding: isMobile ? "5px 1px 16px" : "5px 2px 20px",
          }}
        >
          {testimonials.map((item, index) => (
            <motion.article
              key={item.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
              whileInView={
                shouldReduceMotion ? undefined : { opacity: 1, y: 0 }
              }
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.6,
                delay: index * 0.08,
              }}
              whileHover={shouldReduceMotion ? undefined : { y: -5 }}
              style={{
                flex: isMobile
                  ? "0 0 88%"
                  : isTablet
                    ? "0 0 min(480px, 75%)"
                    : "0 0 min(480px, 85vw)",
                boxSizing: "border-box",
                minWidth: 0,
                scrollSnapAlign: "start",
                background: "#FAFAFA",
                border: "1px solid #E5E5E5",
                borderRadius: "16px",
                padding: isMobile ? "22px" : isTablet ? "26px" : "32px",
                minHeight: isMobile ? "320px" : "350px",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <div
                style={{
                  color: "#23966B",
                  fontSize: "34px",
                  fontFamily: "Georgia, serif",
                  lineHeight: 1,
                  marginBottom: "24px",
                }}
              >
                “
              </div>

              <p
                style={{
                  color: "#525252",
                  fontFamily: "'Inter Variable', sans-serif",
                  fontSize: isMobile ? "14px" : isTablet ? "15px" : "17px",
                  lineHeight: isMobile ? 1.75 : 1.8,
                  overflowWrap: "anywhere",
                  margin: "0 0 30px",
                  flex: 1,
                }}
              >
                {item.quote}
              </p>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "14px",
                  borderTop: "1px solid #E5E5E5",
                  paddingTop: "22px",
                }}
              >
                <div
                  style={{
                    width: "48px",
                    height: "48px",
                    flexShrink: 0,
                    borderRadius: "50%",
                    background: "#DDF3E9",
                    color: "#16845B",
                    display: "grid",
                    placeItems: "center",
                    fontFamily: "'Manrope Variable', sans-serif",
                    fontWeight: 700,
                  }}
                >
                  {item.initials}
                </div>

                <div style={{ minWidth: 0 }}>
                  <h3
                    style={{
                      fontFamily: "'Manrope Variable', sans-serif",
                      fontSize: "15px",
                      fontWeight: 700,
                      margin: 0,
                    }}
                  >
                    {item.name}
                  </h3>

                  <p
                    style={{
                      fontFamily: "'Inter Variable', sans-serif",
                      fontSize: isMobile ? "11px" : "13px",
                      lineHeight: 1.6,
                      overflowWrap: "anywhere",
                      color: "#858585",
                      margin: "5px 0 0",
                    }}
                  >
                    {item.role}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
