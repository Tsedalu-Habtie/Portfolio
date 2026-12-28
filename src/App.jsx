import { useEffect, useState } from "react";
import TypedBanner from "./TypedBanner.jsx";
import ProfileTitle from "./ProfileTitle.jsx";
import BrandIcon from "./BrandIcon.jsx";
import { me, projects, skills, background, services } from "./data.js";

const links = ["about", "skills", "projects", "education", "contact"];
const cap = (s) => s[0].toUpperCase() + s.slice(1);

function Nav({ theme, toggle }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("about");
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    const sections = links
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: [0, 0.2, 0.5, 0.8] },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);
  return (
    <nav
      className={`navbar navbar-expand-lg sticky-top nav-bg ${scrolled ? "nav-scrolled" : ""}`}
      aria-label="Main navigation"
    >
      <div className="container nav-container">
        <a
          className="navbar-brand brand"
          href="#top"
          onClick={() => setOpen(false)}
        >
          <span className="brand-mark">T</span>
          {me.name}
          <span className="brand-dot">.</span>
        </a>
        <button
          className="navbar-toggler"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="portfolio-navigation"
          aria-label="Toggle navigation"
        >
          <span />
          <span />
          <span />
        </button>
        <div
          id="portfolio-navigation"
          className={`collapse navbar-collapse nav-collapse ${open ? "show" : ""}`}
        >
          <ul className="navbar-nav ms-auto align-items-lg-center">
            {links.map((l) => (
              <li className="nav-item" key={l}>
                <a
                  className={`nav-link ${active === l ? "active" : ""}`}
                  href={`#${l}`}
                  onClick={() => {
                    setOpen(false);
                    setActive(l);
                  }}
                >
                  {cap(l)}
                </a>
              </li>
            ))}
          </ul>
          <button className="btn btn-sm theme-toggle ms-lg-3" onClick={toggle}>
            <span>{theme === "light" ? "☾" : "☀"}</span>
            {theme === "light" ? "Dark" : "Light"}
          </button>
        </div>
      </div>
    </nav>
  );
}

const Section = ({ id, title, eyebrow, children }) => (
  <section id={id} className="section">
    <div className="container">
      {eyebrow && <p className="section-eyebrow">{eyebrow}</p>}
      <h2 className="section-title">
        {title}
        <span className="title-period">.</span>
      </h2>
      {children}
    </div>
  </section>
);

function Footer() {
  const socials = [
    { name: "LinkedIn", icon: "in", url: me.linkedin },
    { name: "Facebook", icon: "f", url: me.facebook },
    { name: "Instagram", icon: "◎", url: me.instagram },
    { name: "TikTok", icon: "♪", url: me.tiktok },
    { name: "YouTube", icon: "▶", url: me.youtube },
    { name: "Telegram", icon: "✈", url: me.telegram },
  ];
  return (
    <footer id="contact" className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-intro">
            <a className="footer-brand" href="#top">
              {me.name}
              <span>.</span>
            </a>
            <p>
              Let’s connect, exchange ideas and create something meaningful.
            </p>
            <p className="footer-location">{me.location}</p>
          </div>
          <div className="footer-contact-block">
            <h2>Contact</h2>
            <div className="footer-contact-list">
              <div className="footer-contact-item footer-phone">
                <BrandIcon name="Phone" />
                <span>
                  <small>MOBILE</small>
                  <strong>{me.phone}</strong>
                </span>
                <a
                  className="footer-call-action"
                  href={`tel:${me.phone.replace(/[^+\d]/g, "")}`}
                >
                  Call now
                </a>
              </div>
              <a className="footer-contact-item" href={`mailto:${me.email}`}>
                <BrandIcon name="Email" />
                <span>
                  <small>EMAIL</small>
                  <strong>{me.email}</strong>
                </span>
              </a>
            </div>
          </div>
          <div className="footer-social-block">
            <h2>Connect online</h2>
            <div className="footer-socials">
              {socials.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Visit ${social.name}`}
                >
                  <BrandIcon name={social.name} />
                  {social.name}
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {me.name}. All rights reserved.
          </span>
          <a href="#top">Back to top</a>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const [started, setStarted] = useState(false);
  const [theme, setTheme] = useState(
    () => localStorage.getItem("portfolio-theme") || "dark",
  );
  useEffect(() => {
    document.documentElement.setAttribute("data-bs-theme", theme);
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);
  return (
    <div id="top">
      <Nav
        theme={theme}
        toggle={() => setTheme(theme === "light" ? "dark" : "light")}
      />
      <main>
        <div className="hero-stage">
          <TypedBanner onStart={() => setStarted(true)} />
          <header className="hero">
            <div className="container hero-container">
              <div className="row align-items-center g-4 g-lg-5">
                <div className="col-lg-7 hero-content">
                  <div className="profile-photo-placeholder">
                    <img
                      src="/tsedalu-profile.webp"
                      alt="Tsedalu Habtie"
                      className="profile-photo"
                    />
                  </div>
                  <ProfileTitle name={me.name} start={started} />
                  <p className="lead my-4">
                    I’m {me.name}, a full-stack developer focused on building
                    modern web applications, intelligent features and seamless
                    digital experiences. I turn ideas into responsive products
                    by combining creative front-end design, reliable back-end
                    systems and practical AI integration.
                  </p>
                  <div className="hero-actions">
                    <a className="btn btn-main me-2 mb-2" href="#projects">
                      Explore my work
                    </a>
                    {me.cv && (
                      <a className="btn btn-line mb-2" href={me.cv} download>
                        Download CV
                      </a>
                    )}
                  </div>
                  <div className="hero-social">
                    <a href={me.github} target="_blank" rel="noreferrer">
                      GitHub
                    </a>
                    <a href={me.linkedin} target="_blank" rel="noreferrer">
                      LinkedIn
                    </a>
                  </div>
                </div>
                <div className="col-lg-5">
                  <div className="intro-card">
                    <div className="intro-card-head">
                      <span>AT A GLANCE</span>
                      <span className="live-dot">● AVAILABLE</span>
                    </div>
                    <dl className="titleblock">
                      <div>
                        <dt>Front end</dt>
                        <dd>React, JavaScript, HTML & CSS</dd>
                      </div>
                      <div>
                        <dt>Back end</dt>
                        <dd>Node.js, Express, REST APIs</dd>
                      </div>
                      <div>
                        <dt>AI integration</dt>
                        <dd>Intelligent features & AI-powered tools</dd>
                      </div>
                      <div>
                        <dt>Based in</dt>
                        <dd>{me.location}</dd>
                      </div>
                    </dl>
                    <div className="intro-card-foot">
                      CURIOUS BY NATURE. BUILT TO SOLVE.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </header>
          <svg
            className="hero-wave"
            viewBox="0 0 1440 110"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M0 40C150 82 300 96 430 88C640 74 780 8 960 10C1130 14 1270 100 1440 70V110H0Z" />
          </svg>
        </div>
        <Section id="about" title="A little about me" eyebrow="INTRODUCTION">
          <p className="measure about-lead">
            I enjoy turning complex ideas into practical digital products. My
            work centers on full-stack web development, clean user experiences,
            dependable APIs and AI-powered features that make applications more
            useful.
          </p>
          <div className="row g-4 mt-3">
            {services.map(([t, d], i) => (
              <div className="col-md-4" key={t}>
                <div className="service-card">
                  <span className="card-index">{i + 1}</span>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </div>
              </div>
            ))}
          </div>
        </Section>
        <Section id="skills" title="Tools of the trade" eyebrow="EXPERTISE">
          <div className="row g-4">
            {Object.entries(skills).map(([group, items], i) => (
              <div className="col-sm-6 col-lg-3" key={group}>
                <div className={`skill-card skill-card-${i + 1}`}>
                  <div className="skill-card-heading">
                    <span className="card-index">{i + 1}</span>
                    <span className="skill-card-symbol" aria-hidden="true">
                      {["✦", "⌘", "⚙", "◈"][i]}
                    </span>
                  </div>
                  <h3>{group}</h3>
                  <ul className="list-unstyled">
                    {items.map((item) => (
                      <li key={item}>
                        <span className="skill-mark" aria-hidden="true">
                          ✦
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </Section>
        <Section
          id="projects"
          title="Selected projects"
          eyebrow="FEATURED WORK"
        >
          <p className="section-intro">
            A few things I’ve designed, developed and brought to life.
          </p>
          <div className="row g-4 project-grid">
            {projects.map((p, i) => (
              <div className="col-md-6 col-xl-4" key={p.title}>
                <article className="project-card">
                  <div className={`project-preview project-visual-${i + 1}`}>
                    <div className="preview-browser">
                      <div className="preview-browser-bar">
                        <span></span>
                        <span></span>
                        <span></span>
                        <i></i>
                      </div>
                      {i === 0 ? (
                        <div className="preview-forum">
                          <div className="preview-mini-nav">
                            EVANGADI <b>Forum</b>
                          </div>
                          <div className="preview-forum-content">
                            <strong>Welcome to the community</strong>
                            <small>Ask questions. Share knowledge.</small>
                            <div className="preview-search">
                              Search questions...
                            </div>
                            <div className="preview-lines">
                              <span></span>
                              <span></span>
                              <span></span>
                            </div>
                          </div>
                        </div>
                      ) : i === 1 ? (
                        <div className="preview-netflix">
                          <div className="preview-netflix-nav">
                            N <span>NETFLIX</span>
                          </div>
                          <div className="preview-netflix-copy">
                            <b>Unlimited stories.</b>
                            <small>Watch anywhere.</small>
                            <span>Explore titles</span>
                          </div>
                          <div className="preview-posters">
                            <i></i>
                            <i></i>
                            <i></i>
                          </div>
                        </div>
                      ) : (
                        <div className="preview-chat">
                          <div className="preview-chat-head">✳ ChatGPT</div>
                          <div className="preview-chat-content">
                            <b>How can I help you today?</b>
                            <span>Explain a complex idea...</span>
                            <span>Help me write code...</span>
                            <span>Brainstorm something new...</span>
                          </div>
                          <div className="preview-chat-input">
                            Message ChatGPT
                          </div>
                        </div>
                      )}
                    </div>
                    <span
                      className="project-number-badge"
                      aria-label={`Project ${i + 1}`}
                    >
                      {i + 1}
                    </span>
                  </div>
                  <div
                    className="project-links"
                    aria-label={`${p.title} links`}
                  >
                    <a href={p.url} target="_blank" rel="noreferrer">
                      Visit site
                    </a>
                    <a href={p.github} target="_blank" rel="noreferrer">
                      View GitHub
                    </a>
                  </div>
                  <div className="project-body">
                    <h3>{p.title}</h3>
                    <p>{p.text}</p>
                    <ul className="tags">
                      {p.tags.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </Section>
        <Section
          id="education"
          title="Learning that shapes my work"
          eyebrow="EDUCATION & TRAINING"
        >
          <div className="education-list">
            {background.map((b, i) => (
              <div className="education-item" key={b.title}>
                <span className="education-index">{i + 1}</span>
                <div>
                  <h3>{b.title}</h3>
                  {b.place && <p className="education-place">{b.place}</p>}
                  <p>{b.text}</p>
                </div>
              </div>
            ))}
          </div>
        </Section>
      </main>
      <Footer />
    </div>
  );
}
