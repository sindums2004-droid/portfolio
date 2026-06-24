import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import "./Projects.css";

const IconExternal = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
);

const IconPlay = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <polygon points="5 3 19 12 5 21 5 3" />
  </svg>
);

function ProjectCard({ project, index }) {
  const media = [
    ...project.images.map((img) => ({ type: "image", src: img })),
    ...(project.video ? [{ type: "video", src: project.video }] : []),
  ];

  const [current, setCurrent] = useState(0);
  const isVideo = media[current].type === "video";

  useEffect(() => {
    if (!isVideo) {
      const timer = setTimeout(() => {
        setCurrent((prev) => (prev + 1) % media.length);
      }, 3500);
      return () => clearTimeout(timer);
    }
  }, [current, media, isVideo]);

  return (
    <motion.div
      className="project-card"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Media */}
      <div className="project-media">
        {isVideo ? (
          <video
            src={media[current].src}
            autoPlay muted playsInline
            onEnded={() => setCurrent(0)}
          />
        ) : (
          <img src={media[current].src} alt={project.title} />
        )}

        {/* Slide dots */}
        {media.length > 1 && (
          <div className="media-dots">
            {media.map((m, i) => (
              <button
                key={i}
                className={`media-dot ${i === current ? "active" : ""}`}
                onClick={() => setCurrent(i)}
                title={m.type === "video" ? "Video" : `Image ${i + 1}`}
              >
                {m.type === "video" ? <IconPlay /> : null}
              </button>
            ))}
          </div>
        )}

        {/* Overlay */}
        <div className="project-overlay">
          <span className="tech-badge-top">{project.tech}</span>
        </div>
      </div>

      {/* Content */}
      <div className="project-content">
        <div className="project-meta">
          <span className="tech-badge">{project.tech}</span>
          {project.link && (
            <a href={project.link} target="_blank" rel="noreferrer" className="project-link">
              <IconExternal />
            </a>
          )}
        </div>
        <h2>{project.title}</h2>
        <p>{project.description}</p>
      </div>
    </motion.div>
  );
}

function Projects() {
  const projects = [
    {
      title: "Smart Bill Hub",
      description: "A centralized billing system developed using Python and SQL. It automates bill generation, invoice management, payment tracking, and reporting.",
      tech: "Python • SQL",
      images: ["/projects/smart-bill/1.png", "/projects/smart-bill/2.jpeg"],
      video: null,
      link: null,
    },
    {
      title: "IoT Bootcamp",
      description: "Arduino-based IoT projects including LED Control, Traffic Signal System, Servo Motor Control and Ultrasonic Distance Measurement.",
      tech: "Arduino • IoT",
      images: ["/projects/iot/1.png", "/projects/iot/2.png", "/projects/iot/3.png"],
      video: "/projects/iot/video.mp4",
      link: null,
    },
  ];

  return (
    <section className="projects-section container" id="projects">
      <motion.div
        className="projects-header"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-30px" }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <span className="section-label">My Work</span>  
      </motion.div>

      <div className="project-grid">
        {projects.map((project, index) => (
          <ProjectCard key={index} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}

export default Projects;