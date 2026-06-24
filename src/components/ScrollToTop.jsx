import { useState, useEffect } from "react";
import "./ScrollToTop.css";

const IconChevronUp = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="18 15 12 9 6 15"/>
  </svg>
);

function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollPct, setScrollPct]   = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled  = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setIsVisible(scrolled > 300);
      setScrollPct(docHeight > 0 ? (scrolled / docHeight) * 100 : 0);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // SVG circle progress
  const r = 22;
  const circ = 2 * Math.PI * r;
  const offset = circ - (scrollPct / 100) * circ;

  return (
    <button
      className={`scroll-to-top ${isVisible ? "show" : ""}`}
      onClick={scrollToTop}
      title="Back to top"
      aria-label="Scroll to top"
    >
      <svg className="scroll-progress" width="56" height="56" viewBox="0 0 56 56">
        <circle cx="28" cy="28" r={r} className="progress-track" />
        <circle
          cx="28" cy="28" r={r}
          className="progress-fill"
          strokeDasharray={circ}
          strokeDashoffset={offset}
          style={{ transform: "rotate(-90deg)", transformOrigin: "50% 50%" }}
        />
      </svg>
      <span className="scroll-icon"><IconChevronUp /></span>
    </button>
  );
}

export default ScrollToTop;