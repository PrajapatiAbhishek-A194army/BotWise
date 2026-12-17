import Header from "./components/Header";
import Hero from "./sections/Hero";
import HowItWorks from "./sections/HowItWorks";
import Features from "./sections/Features";
import SmoothScroll from "./animations/SmoothScroll";
import { MotionConfig } from "motion/react";
import Pricing from "./sections/Pricing";
import Testimonials from "./sections/Testinomials";
import Footer from "./sections/Footer";
function App() {
  return (
    <MotionConfig reducedMotion="user">
      <main
        style={{
          minHeight: "100vh",
          background: "#F8FAF9",
          color: "#1C1C1C",
          fontFamily: "'Inter Variable', sans-serif",
        }}
      >
        <SmoothScroll></SmoothScroll>
        <Header />

        <Hero />

        <HowItWorks />

        <Features></Features>
        <Pricing />
        <Testimonials />
        <Footer></Footer>
      </main>
    </MotionConfig>
  );
}

export default App;
