import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import "./Home.css";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-40px" },
  transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] },
});

const stats = [
  { value: "MCA", label: "Reva University" },
  { value: "Full Stack", label: "Developer" },
  { value: "2+", label: "Projects Built" },
];

/* ---- Social SVG Icons ---- */


const IconLinkedIn = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const IconGitHub = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12" />
  </svg>
);

const IconX = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const IconMail = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </svg>
);

const IconArrow = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);

function Home() {
  const roles = ["Full Stack Developer", "Python Developer", "AI Enthusiast"];
  const [roleIndex, setRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(150);

  useEffect(() => {
    let timer;
    const handleType = () => {
      const fullText = roles[roleIndex];
      if (!isDeleting) {
        // Typing
        setCurrentText(fullText.substring(0, currentText.length + 1));
        setTypingSpeed(100);

        if (currentText === fullText) {
          timer = setTimeout(() => setIsDeleting(true), 2000);
          return;
        }
      } else {
        // Deleting
        setCurrentText(fullText.substring(0, currentText.length - 1));
        setTypingSpeed(55);

        if (currentText === "") {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
          setTypingSpeed(300);
          return;
        }
      }

      timer = setTimeout(handleType, typingSpeed);
    };

    timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, roleIndex, typingSpeed]);

  return (
    <section className="hero-section container">
      <div className="hero-content">

        {/* Badge */}
        <motion.div {...fadeUp(0)}>
          <span className="hero-badge">
            <span className="hero-badge-dot" />
            Available for work
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1 className="hero-heading display-heading" {...fadeUp(0.08)}>
          Hello, I'm <br />
          <span className="gradient-text">Sindu M S</span>
        </motion.h1>

        {/* Typewriter Subtitle */}
        <motion.div className="hero-subtitle-container" {...fadeUp(0.15)}>
          <h2 className="hero-subtitle">
            I'm a <span className="gradient-text">{currentText}</span>
            <span className="typewriter-cursor">|</span>
          </h2>
        </motion.div>

        {/* Description */}
        <motion.p className="hero-description" {...fadeUp(0.22)}>
          MCA Student based in Bengaluru, India.
          I build immersive web applications with scalable Python backends
          and user-centric React designs.
        </motion.p>

        {/* CTAs */}
        <motion.div className="hero-ctas" {...fadeUp(0.3)}>
          <Link to="/contact" className="btn-primary">
            Say Hello! <IconArrow />
          </Link>
          <Link to="/projects" className="btn-outline">
            View Work
          </Link>
        </motion.div>

        {/* Social Links */}
        <motion.div className="hero-socials" {...fadeUp(0.38)}>

          <a href="https://www.linkedin.com/in/sindu-m-s" target="_blank" rel="noreferrer" className="social-pill" title="LinkedIn">
            <IconLinkedIn />
          </a>
          <a href="https://github.com/sindums2004-droid" target="_blank" rel="noreferrer" className="social-pill" title="GitHub">
            <IconGitHub />
          </a>
          <a href="https://x.com/yourhandle" target="_blank" rel="noreferrer" className="social-pill" title="X (Twitter)">
            <IconX />
          </a>
          <a href="mailto:sindums2004@gmail.com" target="_blank" rel="noreferrer" className="social-pill" title="Email">
            <IconMail />
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div className="hero-stats" {...fadeUp(0.46)}>
          {stats.map((stat, i) => (
            <div className="stat-item" key={i}>
              <h3>{stat.value}</h3>
              <p>{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Image */}
      <motion.div
        className="hero-image-wrapper"
        initial={{ opacity: 0, scale: 0.85, x: 60 }}
        whileInView={{ opacity: 1, scale: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="hero-image-outer">
          <div className="hero-image-ring" />
          <div className="hero-image-card">
            <img src="/photo.jpeg" alt="Sindu M S" />
          </div>
          {/* Floating chips */}
          <motion.div
            className="hero-chip chip-top"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <span></span> Full Stack Dev
          </motion.div>
          <motion.div
            className="hero-chip chip-bottom"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          >
            <span></span> Reva University
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

export default Home;