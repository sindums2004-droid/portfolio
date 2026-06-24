import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import "./About.css";

const fadeUp = (delay = 0) => ({
  initial:   { opacity: 0, y: 40 },
  whileInView:   { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-45px" },
  transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] },
});

/* ---- SVG Icons ---- */
const IconCode = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="16 18 22 12 16 6"/>
    <polyline points="8 6 2 12 8 18"/>
  </svg>
);

const IconServer = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="8" rx="2" ry="2"/>
    <rect x="2" y="14" width="20" height="8" rx="2" ry="2"/>
    <line x1="6" y1="6" x2="6.01" y2="6"/>
    <line x1="6" y1="18" x2="6.01" y2="18"/>
  </svg>
);

const IconDatabase = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <ellipse cx="12" cy="5" rx="9" ry="3"/>
    <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/>
    <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>
  </svg>
);

const IconTool = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
  </svg>
);



const IconLinkedIn = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 1 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

const IconDownload = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
    <polyline points="7 10 12 15 17 10"/>
    <line x1="12" y1="15" x2="12" y2="3"/>
  </svg>
);

const IconBriefcase = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="7" width="20" height="14" rx="2" ry="2"/>
    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
  </svg>
);

const skills = [
  { icon: <IconCode />,     number: "01", title: "Frontend",  desc: "HTML, CSS, JavaScript, React.js" },
  { icon: <IconServer />,   number: "02", title: "Backend",   desc: "Python, FastAPI, Node.js" },
  { icon: <IconDatabase />, number: "03", title: "Database",  desc: "MySQL, PostgreSQL" },
  { icon: <IconTool />,     number: "04", title: "Tools",     desc: "Git, VS Code" },
];

const certificates = [
  {
    title: "Python Programming",
    issuer: "Infosys Springboard",
    image: "/certificates/certificate1.png",
    date: "2024"
  },
  {
    title: "SQL & Databases",
    issuer: "Infosys Springboard",
    image: "/certificates/certificate2.png",
    date: "2024"
  },
  {
    title: "IoT Bootcamp",
    issuer: "Reva University",
    image: "/certificates/certificate3.png",
    date: "2025"
  }
];

function About() {
  const [activeCert, setActiveCert] = useState(null);

  return (
    <section className="about-section container" id="about">

      {/* ---- Intro Card ---- */}
      <motion.div className="about-main-card" {...fadeUp(0)}>
        <div className="about-image-col">
          <div className="about-img-wrapper">
            <img src="/photo.jpeg" alt="Sindu M S" />
          </div>
          <div className="floating-socials">

            <a href="https://www.linkedin.com/in/sindu-m-s" target="_blank" rel="noreferrer" className="social-badge">
              <IconLinkedIn /> LinkedIn
            </a>
          </div>
        </div>

        <div className="about-text-col">
          <span className="section-label">About Me</span>
          <h2 className="display-heading about-heading">
            Full Stack Developer <br />&amp; <span className="gradient-text">AI Enthusiast</span>
          </h2>

          <p>
            Hello! I'm <strong>Sindu M S</strong>, an MCA student passionate about Full Stack
            Development, Artificial Intelligence, Machine Learning, and Automation. I enjoy
            creating modern websites, solving real-world problems, and building scalable software.
          </p>

          <p>
            I'm continuously learning new technologies and improving my programming skills to
            build impactful digital experiences.
          </p>

          <div className="about-buttons">
            <Link to="/projects" className="btn-primary">
              <IconBriefcase /> My Projects
            </Link>
            <a href="/resume.pdf" download="Sindu_MS_Resume.pdf" className="btn-outline">
              <IconDownload /> Download CV
            </a>
          </div>
        </div>
      </motion.div>

      {/* ---- Skills Section ---- */}
      <div className="skills-section">
        <motion.div className="skills-header" {...fadeUp(0.1)}>
          <span className="section-label">What I Do</span>
          <h2 className="display-heading skills-heading">
            Technical <span className="gradient-text">Skills</span>
          </h2>
          <p>
            A breakdown of the tools and technologies I use to bring modern
            applications and scalable backends to life.
          </p>
        </motion.div>

        <div className="skills-grid">
          {skills.map((skill, i) => (
            <motion.div
              className="skill-card"
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="skill-number">{skill.number}</div>
              <div className="skill-icon">{skill.icon}</div>
              <h3>{skill.title}</h3>
              <p>{skill.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ---- Certificates Section ---- */}
      <div className="certificates-section">
        <motion.div className="certificates-header" {...fadeUp(0.1)}>
          <span className="section-label">Achievements</span>
          <h2 className="display-heading certificates-heading">
            My <span className="gradient-text">Certificates</span>
          </h2>
          <p>
            Credentials and hands-on bootcamps completed during my academic and professional journey.
          </p>
        </motion.div>

        <div className="certificates-grid">
          {certificates.map((cert, i) => (
            <motion.div
              className="certificate-card"
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-45px" }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => setActiveCert(cert)}
            >
              <div className="certificate-img-wrapper">
                <img src={cert.image} alt={cert.title} />
                <div className="certificate-overlay">
                  <span className="view-btn">View Certificate</span>
                </div>
              </div>
              <div className="certificate-info">
                <h3>{cert.title}</h3>
                <p>{cert.issuer} • {cert.date}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ---- Lightbox Modal ---- */}
      <AnimatePresence>
        {activeCert && (
          <motion.div
            className="lightbox-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveCert(null)}
          >
            <motion.div
              className="lightbox-content"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button className="lightbox-close" onClick={() => setActiveCert(null)} aria-label="Close lightbox">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
              <img src={activeCert.image} alt={activeCert.title} className="lightbox-image" />
              <div className="lightbox-caption">
                <h3>{activeCert.title}</h3>
                <p>{activeCert.issuer} • {activeCert.date}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}

export default About;