
import { useState } from "react";

import {
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  ArrowUpRight,
  Menu,
  X,
  Code2,
  Database,
  Globe,
  GraduationCap,
  Award,
  Layers,
  Sparkles,
  MonitorSmartphone,
  ArrowDown,
  Briefcase,
  CalendarDays,
  CheckCircle2,
} from "lucide-react";

import "./index.css";

// Custom LinkedIn icon
function LinkedinIcon({ size = 18 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.45H4.96V9.02h2.97v9.43ZM6.45 7.73a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44Zm12 10.72h-2.96v-4.59c0-1.09-.02-2.49-1.52-2.49-1.52 0-1.75 1.18-1.75 2.41v4.67H9.26V9.02h2.84v1.29h.04c.4-.74 1.36-1.52 2.8-1.52 3 0 3.55 1.97 3.55 4.53v5.13Z" />
    </svg>
  );
}

// Skills
const skills = [
  {
    title: "Frontend Development",
    icon: Code2,
    items: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Responsive Design",
      "Landing Page Design",
    ],
  },
  {
    title: "WordPress & E-commerce",
    icon: Globe,
    items: [
      "WordPress",
      "Elementor",
      "WPBakery",
      "Divi",
      "WooCommerce",
      "WPForms",
    ],
  },
  {
    title: "Web Operations",
    icon: Layers,
    items: [
      "Website Maintenance",
      "Website Migration",
      "Hosting Setup",
    ],
  },
  {
    title: "Programming & Database",
    icon: Database,
    items: ["Java", "SQL", "MySQL"],
  },
];

// Work experience
const experiences = [
  {
    role: "WordPress Developer Intern",
    company: "Digilogy (Group of Casagrand)",
    date: "June 2025 — December 2025",
    type: "Internship",
    points: [
      "Developed and maintained WordPress websites for clients across Healthcare, Real Estate and Retail.",
      "Designed and launched a full-featured property listings website, improving client visibility and user engagement.",
      "Built visually engaging websites using WordPress themes, plugins and page builders including Elementor, WPBakery and Divi.",
      "Implemented custom contact, inquiry and WPForms forms to streamline client interactions and lead generation.",
      "Created responsive business websites and landing pages optimized for desktop and mobile.",
      "Used HTML, CSS and JavaScript for advanced customization and dynamic features.",
      "Collaborated with clients to translate requirements into user-friendly, high-performance websites.",
    ],
  },
  {
    role: "Web Developer",
    company: "Trios Technologies Private Ltd, Chennai",
    date: "June 2024 — August 2024",
    type: "Experience",
    points: [
      "Developed a functional website using HTML, CSS and JavaScript with MySQL database integration.",
      "Implemented database connectivity to store and retrieve user data securely.",
      "Created interactive features including dynamic forms, login/authentication and data-driven pages.",
      "Built responsive layouts for desktop and mobile with cross-browser compatibility.",
      "Optimized website performance and maintained clean, well-structured code.",
    ],
  },
];

// Certifications
const certifications = [
  ["HTML", "Great Learning"],
  ["Java", "Udemy"],
  ["SQL", "Simplilearn"],
  ["Cloud Computing", "NPTEL"],
];

// Navbar
function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    "About",
    "Skills",
    "Experience",
    "Education",
    "Contact",
  ];

  return (
    <header className="navbar">
      <a
        className="brand"
        href="#home"
        onClick={() => setOpen(false)}
      >
        <span className="brand-mark">
          K<span>.</span>
        </span>

        <span>
          Kanimozhi<span className="brand-muted">.V</span>
        </span>
      </a>

      <button
        className="menu-toggle"
        aria-label="Toggle navigation"
        onClick={() => setOpen(!open)}
      >
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>

      <nav className={open ? "nav-links nav-open" : "nav-links"}>
        {links.map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase()}`}
            onClick={() => setOpen(false)}
          >
            {link}
          </a>
        ))}

        <a
          className="nav-cta"
          href="mailto:kanimozhiveduthalai@gmail.com"
        >
          Let's talk <ArrowUpRight size={15} />
        </a>
      </nav>
    </header>
  );
}

// Hero section
function Hero() {
  return (
    <section className="hero section-wrap" id="home">
      <div className="hero-copy">
        <div className="availability">
          <span className="status-dot" />
          FRONTEND & WORDPRESS DEVELOPER
        </div>

        <p className="eyebrow">HELLO, I'M KANIMOZHI V.</p>

        <h1>
          I build digital
          <br />
          <span>experiences</span>
          <br />
          that feel right.
        </h1>

        <p className="hero-description">
          Frontend Developer passionate about creating responsive,
          user-friendly websites and bringing ideas to life with
          clean design and thoughtful development.
        </p>

        <div className="hero-actions">
          <a className="button button-primary" href="#experience">
            Explore my work <ArrowUpRight size={17} />
          </a>

          <a
            className="button button-outline"
            href="mailto:kanimozhiveduthalai@gmail.com"
          >
            <Mail size={17} /> Get in touch
          </a>
        </div>

        <div className="hero-socials">
          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <LinkedinIcon size={18} />
          </a>

          <a
            href="mailto:kanimozhiveduthalai@gmail.com"
            aria-label="Email"
          >
            <Mail size={18} />
          </a>

          <a href="tel:+916383772687" aria-label="Phone">
            <Phone size={18} />
          </a>
        </div>
      </div>

      <div className="hero-art">
        <div className="orbit orbit-one" />
        <div className="orbit orbit-two" />
        <div className="hero-glow" />

        <div className="profile-card">
          <div className="profile-top">
            <span>PORTFOLIO / 2025</span>
            <Sparkles size={17} />
          </div>

          <div className="profile-monogram">
            K<span>.</span>
          </div>

          <div className="profile-bottom">
            <div>
              <strong>Kanimozhi V.</strong>
              <span>Frontend Developer</span>
            </div>

            <span className="profile-arrow">
              <ArrowUpRight size={20} />
            </span>
          </div>
        </div>

        <div className="float-chip chip-code">
          <Code2 size={16} /> Clean code
        </div>

        <div className="float-chip chip-responsive">
          <MonitorSmartphone size={16} /> Responsive UI
        </div>

        <div className="hero-location">
          <MapPin size={14} /> Orathy, Tamil Nadu, India
        </div>
      </div>

      <a href="#about" className="scroll-cue">
        <span>SCROLL TO DISCOVER</span>
        <ArrowDown size={15} />
      </a>
    </section>
  );
}

// Reusable section heading
function SectionHeading({ kicker, title, accent }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{kicker}</p>
      <h2>
        {title} <span>{accent}</span>
      </h2>
    </div>
  );
}

// About section
function About() {
  return (
    <section className="content-section about-section" id="about">
      <div className="section-wrap">
        <SectionHeading
          kicker="A LITTLE INTRODUCTION"
          title="Design-minded."
          accent="Detail-driven."
        />

        <div className="about-grid">
          <div className="about-lead">
            <span className="quote-mark">“</span>
            <h3>
              Turning ideas into useful, engaging web experiences.
            </h3>
          </div>

          <div className="about-copy">
            <p>
              Frontend Developer with hands-on experience in HTML,
              CSS, JavaScript and WordPress. I enjoy building
              responsive websites, creating clear user journeys
              and solving practical problems through technology.
            </p>

            <p>
              My experience spans client websites, property
              listings, landing pages and database-connected web
              applications. I’m always eager to learn, improve
              and work with modern web technologies.
            </p>

            <div className="about-facts">
              <div>
                <strong>2</strong>
                <span>Work experiences</span>
              </div>

              <div>
                <strong>2025</strong>
                <span>Graduate</span>
              </div>

              <div>
                <strong>4</strong>
                <span>Certifications</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Skills section
function Skills() {
  return (
    <section className="content-section skills-section" id="skills">
      <div className="section-wrap">
        <SectionHeading
          kicker="WHAT I WORK WITH"
          title="My technical"
          accent="toolkit."
        />

        <p className="section-intro">
          A practical mix of frontend technologies, WordPress
          tools and web development fundamentals.
        </p>

        <div className="skills-grid">
          {skills.map(({ title, icon: Icon, items }, index) => (
            <article className="skill-card" key={title}>
              <div className="skill-card-top">
                <span className="skill-icon">
                  <Icon size={21} />
                </span>

                <span className="card-number">
                  0{index + 1}
                </span>
              </div>

              <h3>{title}</h3>

              <div className="skill-tags">
                {items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

// Experience section
function Experience() {
  return (
    <section
      className="content-section experience-section"
      id="experience"
    >
      <div className="section-wrap">
        <SectionHeading
          kicker="WHERE I'VE GROWN"
          title="Experience &"
          accent="contributions."
        />

        <div className="timeline">
          {experiences.map((job) => (
            <article className="timeline-item" key={job.company}>
              <div className="timeline-marker">
                <Briefcase size={17} />
              </div>

              <div className="experience-card">
                <div className="experience-meta">
                  <span>{job.type}</span>

                  <span>
                    <CalendarDays size={14} /> {job.date}
                  </span>
                </div>

                <h3>{job.role}</h3>
                <h4>{job.company}</h4>

                <ul>
                  {job.points.map((point) => (
                    <li key={point}>
                      <CheckCircle2 size={15} />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

// Education section
function Education() {
  return (
    <section
      className="content-section education-section"
      id="education"
    >
      <div className="section-wrap">
        <SectionHeading
          kicker="LEARNING NEVER STOPS"
          title="Education &"
          accent="certifications."
        />

        <div className="education-grid">
          <article className="education-card main-education">
            <div className="education-icon">
              <GraduationCap size={24} />
            </div>

            <p className="eyebrow">2021 — 2025</p>

            <h3>
              B.E. Computer Science and Engineering
            </h3>

            <p>
              Velammal Institute of Technology, Tiruvallur
            </p>

            <div className="score-pill">
              CGPA <strong>8.38</strong>
            </div>
          </article>

          <div className="education-side">
            <article className="education-card compact-education">
              <span className="education-icon">
                <GraduationCap size={21} />
              </span>

              <div>
                <p className="eyebrow">2021</p>
                <h3>Higher Secondary (HSC)</h3>

                <p>
                  Government Girls Higher Secondary School,
                  Acharapakkam
                </p>

                <strong className="score-text">74%</strong>
              </div>
            </article>

            <article className="education-card compact-education">
              <span className="education-icon">
                <GraduationCap size={21} />
              </span>

              <div>
                <p className="eyebrow">2019</p>
                <h3>Secondary (SSLC)</h3>

                <p>
                  Government Higher Secondary School, Orathy
                </p>

                <strong className="score-text">66%</strong>
              </div>
            </article>
          </div>
        </div>

        <div className="cert-heading">
          <Award size={20} />
          <h3>Certifications</h3>
        </div>

        <div className="cert-grid">
          {certifications.map(([name, provider]) => (
            <div className="cert-card" key={name}>
              <span className="cert-check">
                <CheckCircle2 size={17} />
              </span>

              <div>
                <strong>{name}</strong>
                <span>{provider}</span>
              </div>

              <ArrowUpRight size={17} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Academic project section
function Project() {
  return (
    <section
      className="content-section project-section"
      id="project"
    >
      <div className="section-wrap">
        <SectionHeading
          kicker="ACADEMIC WORK"
          title="A project with"
          accent="purpose."
        />

        <article className="project-card">
          <div className="project-visual">
            <div className="project-visual-ring ring-a" />
            <div className="project-visual-ring ring-b" />

            <div className="project-device">
              <div className="device-screen">
                <div className="device-line short" />
                <div className="device-line" />
                <div className="device-line medium" />

                <div className="device-lock">RFID</div>

                <div className="device-sensor">
                  <span />
                </div>
              </div>
            </div>

            <span className="project-visual-label">
              RFID + IoT SYSTEM
            </span>
          </div>

          <div className="project-details">
            <span className="project-type">
              ACADEMIC PROJECT
            </span>

            <h3>
              Protecting Theatrical Content from Unauthorized
              Recording Using RFID Authentication and IoT System
            </h3>

            <p>
              Developed a smart security system designed to
              prevent unauthorized video recording in theaters
              by combining RFID-based device authentication
              with IoT sensor-based surveillance.
            </p>

            <div className="project-tags">
              <span>RFID Authentication</span>
              <span>IoT</span>
              <span>Smart Security</span>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

// Footer and contact section
function Footer() {
  return (
    <footer className="footer-section" id="contact">
      <div className="section-wrap">
        <div className="footer-top">
          <div>
            <p className="eyebrow">HAVE A PROJECT IN MIND?</p>

            <h2>
              Let’s create something
              <br />
              <span>meaningful together.</span>
            </h2>
          </div>

          <a
            className="button button-primary footer-button"
            href="mailto:kanimozhiveduthalai@gmail.com"
          >
            Start a conversation <ArrowUpRight size={18} />
          </a>
        </div>

        <div className="contact-grid">
          <a href="mailto:kanimozhiveduthalai@gmail.com">
            <Mail size={18} />

            <span>
              <small>EMAIL ME</small>
              kanimozhiveduthalai@gmail.com
            </span>

            <ArrowUpRight size={16} />
          </a>

          <a href="tel:+916383772687">
            <Phone size={18} />

            <span>
              <small>CALL ME</small>
              +91 63837 72687
            </span>

            <ArrowUpRight size={16} />
          </a>

          <div>
            <MapPin size={18} />

            <span>
              <small>LOCATION</small>
              Orathy, Chengalpattu, Tamil Nadu
            </span>
          </div>
        </div>

        <div className="footer-bottom">
          <a className="brand" href="#home">
            <span className="brand-mark">
              K<span>.</span>
            </span>

            <span>
              Kanimozhi<span className="brand-muted">.V</span>
            </span>
          </a>

          <p>
            Designed & built with care · ©{" "}
            {new Date().getFullYear()} Kanimozhi V.
          </p>

          <a href="#home" className="back-top">
            BACK TO TOP ↑
          </a>
        </div>
      </div>
    </footer>
  );
}

// Main App component
export default function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Education />
        <Project />
      </main>

      <Footer />
    </>
  );
}
