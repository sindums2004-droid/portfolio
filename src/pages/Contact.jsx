import { motion } from "framer-motion";
import "./Contact.css";

const fadeUp = (delay = 0) => ({
  initial:   { opacity: 0, y: 40 },
  whileInView:   { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-45px" },
  transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] },
});

/* ---- SVG Icons ---- */
const IconMail = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
    <polyline points="22,6 12,13 2,6"/>
  </svg>
);

const IconPhone = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.6 19.79 19.79 0 0 1 1.61 5a2 2 0 0 1 1.99-2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 10.5a16 16 0 0 0 6 6l1.37-1.37a2 2 0 0 1 2.12-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
  </svg>
);

const IconPin = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
    <circle cx="12" cy="10" r="3"/>
  </svg>
);



const IconLinkedIn = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

const IconGitHub = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12"/>
  </svg>
);

const IconX = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

const IconSend = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="22" y1="2" x2="11" y2="13"/>
    <polygon points="22 2 15 22 11 13 2 9 22 2"/>
  </svg>
);

const contactInfo = [
  { icon: <IconMail />,  label: "Email",    value: "sindums2004@gmail.com",  href: "mailto:sindums2004@gmail.com" },
  { icon: <IconPhone />, label: "Phone",    value: "+91 7483916802",          href: "tel:+917483916802" },
  { icon: <IconPin />,   label: "Location", value: "Bengaluru, India",        href: null },
];

const socials = [
  { icon: <IconLinkedIn />, label: "LinkedIn", href: "https://www.linkedin.com/in/sindu-m-s" },
  { icon: <IconGitHub />,   label: "GitHub",   href: "https://github.com/sindums2004-droid" },
  { icon: <IconX />,        label: "X (Twitter)", href: "https://x.com/yourhandle" },
  { icon: <IconMail />,     label: "Email",    href: "mailto:sindums2004@gmail.com" },
];

function Contact() {
  return (
    <section className="contact-section container" id="contact">

      <motion.div className="contact-header" {...fadeUp(0)}>
        <span className="section-label">Contact</span>
        <h2 className="display-heading contact-title">
          Let's <span className="gradient-text">Connect</span>
        </h2>
        <p>Feel free to reach out for collaborations, opportunities, or just a quick chat.</p>
      </motion.div>

      <div className="contact-grid">

        {/* Left: Info */}
        <motion.div className="contact-info-col" {...fadeUp(0.1)}>
          <h3>Get in Touch</h3>
          <p className="contact-subtext">
            I'm currently looking for new opportunities and my inbox is always open.
            Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </p>

          <div className="info-items">
            {contactInfo.map((item, i) => (
              <div className="info-item" key={i}>
                <div className="info-icon">{item.icon}</div>
                <div className="info-text">
                  <span className="info-label">{item.label}</span>
                  {item.href
                    ? <a href={item.href} className="info-value">{item.value}</a>
                    : <span className="info-value">{item.value}</span>
                  }
                </div>
              </div>
            ))}
          </div>

          <div className="contact-socials">
            {socials.map((s, i) => (
              <a key={i} href={s.href} target="_blank" rel="noreferrer" className="social-link" title={s.label}>
                {s.icon}
              </a>
            ))}
          </div>
        </motion.div>

        {/* Right: Form */}
        <motion.div className="contact-form-col" {...fadeUp(0.2)}>
          <form className="contact-form">
            <div className="form-row">
              <div className="input-group">
                <label htmlFor="name">Your Name</label>
                <input id="name" type="text" placeholder="John Doe" required />
              </div>
              <div className="input-group">
                <label htmlFor="email">Email Address</label>
                <input id="email" type="email" placeholder="john@example.com" required />
              </div>
            </div>

            <div className="input-group">
              <label htmlFor="subject">Subject</label>
              <input id="subject" type="text" placeholder="Job Opportunity" required />
            </div>

            <div className="input-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" rows="5" placeholder="Write your message here..." required></textarea>
            </div>

            <button type="submit" className="btn-primary form-submit-btn">
              <IconSend /> Send Message
            </button>
          </form>
        </motion.div>

      </div>
    </section>
  );
}

export default Contact;