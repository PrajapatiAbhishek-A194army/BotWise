
import { useEffect } from "react";
import Lenis from "lenis";

import { gsap, ScrollTrigger } from "./gsapConfig";

import "lenis/dist/lenis.css";

function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: false,
      duration: 1.15,
      smoothWheel: true,
      anchors: true,
      respectReducedMotion: true,
    });

    const updateScroll = () => {
      ScrollTrigger.update();
    };

    const updateLenis = (time) => {
      lenis.raf(time * 1000);
    };

    lenis.on("scroll", updateScroll);

    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(updateLenis);
      lenis.off("scroll", updateScroll);
      lenis.destroy();
    };
  }, []);

  return null;
}

export default SmoothScroll;
