import Header from "../components/landing/Header";

import Hero from "../components/landing/Hero";
import HowItWorks from "../components/landing/HowItWorks";
import Features from "../components/landing/Features";
import Pricing from "../components/landing/Pricing";
import Testimonials from "../components/landing/Testinomials";
import Footer from "../components/landing/Footer";

import SmoothScroll from "../animations/SmoothScroll";
function HomePage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#F8FAF9",
        color: "#1C1C1C",
        fontFamily: "'Inter Variable', sans-serif",
      }}
    >
      <SmoothScroll />
      <Header />
      <Hero />
      <HowItWorks />
      <Features />
      <Pricing />
      <Testimonials />
      <Footer />
    </main>
  );
}
export default HomePage;
