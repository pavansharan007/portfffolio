import { useEffect, useMemo, useRef, useState, useLayoutEffect } from "react";
import { motion } from "framer-motion";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Icepooting from "./appwrite/Icepoot";
import {
  ArrowRight,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Send,
  Sparkles,
  Home,
  Star,
} from "lucide-react";
import "./App.css";

gsap.registerPlugin(ScrollTrigger);

/* ═══════════════════════ DATA ═══════════════════════ */

const NAV_ITEMS = [
  { label: "Skills", href: "#skills" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Reviews", href: "#reviews" },
];

const SECTION_IDS = ["home", "skills", "about", "projects", "reviews", "contact"];

const MARQUEE_ITEMS = [
  "MERN Specialist",
  "Realtime Apps with Socket.io",
  "Clean UX and Visual Storytelling",
  "Responsive, Mobile-First Interfaces",
  "Open to Internships and Freelance",
  "Frontend + Backend + Video Editing",
];

const SERVICES = [
  {
    number: "01",
    tag: "Top performing",
    title: "Web Development",
    description:
      "I build responsive, production-ready websites with clean code, smooth interactions, and strong visual structure.",
    tools: ["React", "Tailwind CSS", "Vite", "Framer Motion", "Next.js", "Vercel"],
  },
  {
    number: "02",
    tag: "Product Ready",
    title: "Full Stack Apps",
    description:
      "From API design to database modeling, I build complete products that are maintainable, fast, and scalable.",
    tools: ["Node.js", "Express", "MongoDB", "Socket.io", "Appwrite", "PostgreSQL"],
  },
  {
    number: "03",
    tag: "User Focused",
    title: "UI Systems",
    description:
      "I create reusable interface systems with clear hierarchy, strong typography, and consistent behavior across screens.",
    tools: ["Design Systems", "Reusable Components", "Accessibility", "Motion", "Figma"],
  },
  {
    number: "04",
    tag: "Creative Edge",
    title: "Creative Support",
    description:
      "Alongside coding, I edit content and visuals to present products with more impact and better storytelling.",
    tools: ["Video Editing", "Content Styling", "Landing Narratives", "Visual Design"],
  },
];

const SKILL_GROUPS = [
  {
    title: "Frontend Development",
    items: ["React", "Tailwind CSS", "HTML5", "CSS3", "JavaScript"],
  },
  {
    title: "Backend and Database",
    items: ["Node.js", "Express", "MongoDB", "MySQL", "Socket.io", "Appwrite"],
  },
  {
    title: "Tools and Languages",
    items: ["Git", "GitHub", "VS Code", "Postman", "Python", "C++"],
  },
];

const PROJECTS = [
  {
    number: "01",
    title: "Voya",
    type: "MERN Project",
    description:
      "A real-time P2P bike-sharing platform with Host and Voyager role systems, secure authorization, and live map sync using Socket.io + Leaflet.",
    stacks: ["React", "Tailwind CSS", "Node.js", "Express", "Socket.io", "MongoDB", "Leaflet"],
    image: "https://res.cloudinary.com/dlqirm28c/image/upload/v1768312892/Screenshot_2026-01-13_193103_fupp09.png",
    github: "https://github.com/pavansharan007/Voya",
    live: "https://voyabikeshare.vercel.app/",
  },
  {
    number: "02",
    title: "SkillSphere",
    type: "MERN Project",
    description:
      "A dual-role learning platform where teachers publish private courses and students enroll via unique IDs with module-level progress tracking.",
    stacks: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
    image: "https://res.cloudinary.com/dlqirm28c/image/upload/v1768312586/Screenshot_2026-01-13_192515_l1bbfb.png",
    github: "https://github.com/pavansharan007/skillsphere",
    live: "https://skillsphere-frontend-blush.vercel.app/",
  },
  {
    number: "03",
    title: "DevSphere",
    type: "Full Stack Project",
    description:
      "A developer-focused showcase platform for managing and presenting projects with secure authentication and polished portfolio flow.",
    stacks: ["React", "Tailwind CSS", "Material Tailwind", "Appwrite"],
    image: "https://res.cloudinary.com/dwmpdbsej/image/upload/v1754813824/Screenshot_2025-08-10_134647_ske3ly.png",
    github: "https://github.com/pavansharan007/devsphere.git",
    live: "https://devsphere-encr.vercel.app/",
  },
  {
    number: "04",
    title: "SmartInvest",
    type: "Frontend Project",
    description:
      "A stock discovery and demo-trading experience with market updates and persistent user data connected to backend APIs.",
    stacks: ["HTML", "CSS", "JavaScript", "Flask"],
    image: "https://res.cloudinary.com/dwmpdbsej/image/upload/v1754810178/Screenshot_2025-08-10_120945_svj0yd.png",
    github: "https://github.com/Sindhu1817/Smart-invest",
    live: "https://homepage-phi-bay.vercel.app/",
  },
];

const CAREER_ITEMS = [
  {
    role: "B.Tech in EEE",
    period: "2023 – 2027",
    place: "Vignan's Institute Of Information and Technology",
    location: "Duvvada, Visakhapatnam",
  },
  {
    role: "Intermediate (MPC)",
    period: "2021 – 2023",
    place: "RGUKT Srikakulam",
    location: "Srikakulam, Andhra Pradesh",
  },
  {
    role: "Hands-on Full Stack Builds",
    period: "2024 – Current",
    place: "Self-driven project work",
    location: "Realtime products and portfolio systems",
  },
];

const TESTIMONIALS = [
  {
    text: "Working with Pavan was a great experience. He’s highly focused, quick to understand problems, and delivers practical solutions. His ability to turn ideas into working products is impressive.",
    name: "Yorge",
    role: "Startup Founder",
    date: "Feb 2026",
  },

];

const CONTACT_CHANNELS = [
  {
    label: "Email",
    value: "pavansharan1316@gmail.com",
    href: "mailto:pavansharan1316@gmail.com",
    icon: Mail,
  },
  {
    label: "LinkedIn",
    value: "pavan-sharan-117b23262",
    href: "https://www.linkedin.com/in/pavan-sharan-117b23262",
    icon: Linkedin,
  },
  {
    label: "GitHub",
    value: "pavansharan007",
    href: "https://github.com/pavansharan007",
    icon: Github,
  },
];

const ABOUT_TEXT =
  "Full-stack developer specializing in the MERN ecosystem to build scalable, data-driven web applications. Proficient in architecting robust backends with Node.js and Express, paired with MongoDB for flexible data modeling.";

/* ═══════════════════════ COMPONENT ═══════════════════════ */

function App() {
  const [isPreloading, setIsPreloading] = useState(true);
  const [timeNow, setTimeNow] = useState(() => new Date());
  const [activeSection, setActiveSection] = useState("home");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState({ type: "idle", message: "" });
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    role: "",
    email: "",
    budget: "",
    message: "",
  });

  const mainRef = useRef(null);
  const tickerItems = useMemo(() => [...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS], []);

  const localTime = useMemo(
    () =>
      new Intl.DateTimeFormat("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
        timeZone: "Asia/Kolkata",
      }).format(timeNow),
    [timeNow],
  );

  useEffect(() => {
    const timer = setTimeout(() => setIsPreloading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const intervalId = setInterval(() => setTimeNow(new Date()), 30000);
    return () => clearInterval(intervalId);
  }, []);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.1,
    });

    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { root: null, threshold: 0.15, rootMargin: "-35% 0px -50% 0px" },
    );

    const observedSections = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean);
    observedSections.forEach((section) => observer.observe(section));

    return () => {
      observedSections.forEach((section) => observer.unobserve(section));
      observer.disconnect();
    };
  }, []);

  useLayoutEffect(() => {
    if (isPreloading) return;

    const ctx = gsap.context(() => {
      // Skills cards stacking
      gsap.utils.toArray(".nr-service-card").forEach((card, i) => {
        gsap.fromTo(card,
          { y: 80, opacity: 0, scale: 0.95 },
          {
            y: 0, opacity: 1, scale: 1, duration: 0.8, ease: "power3.out",
            scrollTrigger: { trigger: card, start: "top 85%", end: "top 40%", toggleActions: "play none none reverse" },
            delay: i * 0.05,
          }
        );
      });

      // About text word-by-word
      const aboutWords = gsap.utils.toArray(".nr-about-word");
      if (aboutWords.length > 0) {
        gsap.fromTo(aboutWords,
          { color: "rgba(20,22,23,0.15)" },
          {
            color: "rgba(20,22,23,1)", stagger: 0.03, duration: 0.1,
            scrollTrigger: { trigger: ".nr-about-highlight-text", start: "top 70%", end: "bottom 40%", scrub: 1 },
          }
        );
      }

      // Career rows
      gsap.utils.toArray(".nr-career-row").forEach((row, i) => {
        gsap.fromTo(row,
          { x: -40, opacity: 0 },
          {
            x: 0, opacity: 1, duration: 0.7, ease: "power2.out",
            scrollTrigger: { trigger: row, start: "top 85%", toggleActions: "play none none reverse" },
            delay: i * 0.1,
          }
        );
      });

      // Project cards
      gsap.utils.toArray(".nr-project").forEach((card) => {
        gsap.fromTo(card,
          { y: 60, opacity: 0 },
          {
            y: 0, opacity: 1, duration: 0.8, ease: "power3.out",
            scrollTrigger: { trigger: card, start: "top 85%", toggleActions: "play none none reverse" },
          }
        );
      });

      // Testimonial cards
      gsap.utils.toArray(".nr-testimonial-card").forEach((card, i) => {
        gsap.fromTo(card,
          { y: 50, opacity: 0, scale: 0.96 },
          {
            y: 0, opacity: 1, scale: 1, duration: 0.7, ease: "power2.out",
            scrollTrigger: { trigger: card, start: "top 90%", toggleActions: "play none none reverse" },
            delay: i * 0.05,
          }
        );
      });

      // Section heads
      gsap.utils.toArray(".nr-section-head").forEach((head) => {
        gsap.fromTo(head,
          { y: 40, opacity: 0 },
          {
            y: 0, opacity: 1, duration: 0.8, ease: "power3.out",
            scrollTrigger: { trigger: head, start: "top 80%", toggleActions: "play none none reverse" },
          }
        );
      });

      // Contact panels
      gsap.utils.toArray(".nr-contact-grid .nr-panel").forEach((panel, i) => {
        gsap.fromTo(panel,
          { y: 50, opacity: 0 },
          {
            y: 0, opacity: 1, duration: 0.8, ease: "power3.out",
            scrollTrigger: { trigger: panel, start: "top 85%", toggleActions: "play none none reverse" },
            delay: i * 0.15,
          }
        );
      });
    }, mainRef);

    return () => ctx.revert();
  }, [isPreloading]);

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleContactSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setSubmitState({ type: "idle", message: "" });

    const payloadMessage = [
      `Role: ${formData.role || "-"}`,
      `Budget: ${formData.budget || "-"}`,
      "", "Message:", formData.message || "-",
    ].join("\n");

    try {
      const response = await Icepooting.createData({
        name: formData.name, email: formData.email, phone: formData.phone, msg: payloadMessage,
      });
      if (!response) throw new Error("Submission failed");
      setSubmitState({ type: "success", message: "Message transmitted successfully. I will get back to you soon." });
      setFormData({ name: "", phone: "", role: "", email: "", budget: "", message: "" });
    } catch {
      const subject = `Portfolio Inquiry from ${formData.name || "Website Visitor"}`;
      const body = [
        `Name: ${formData.name || "-"}`, `Phone: ${formData.phone || "-"}`,
        `Role: ${formData.role || "-"}`, `Email: ${formData.email || "-"}`,
        `Budget: ${formData.budget || "-"}`, "", "Message:", formData.message || "-",
      ].join("\n");
      if (typeof window !== "undefined") {
        window.location.href = `mailto:pavansharan1316@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      }
      setSubmitState({ type: "error", message: "Direct form submit failed. Opened your mail app as fallback." });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isPreloading) {
    return (
      <div className="nr-preloader">
        <div className="nr-preloader-inner">
          <p className="nr-preloader-text">PAVAN SARAN</p>
          <div className="nr-preloader-bar"><span /></div>
        </div>
      </div>
    );
  }

  return (
    <div className="nr-page" ref={mainRef}>
      <div className="nr-hex-bg" aria-hidden="true" />

      {/* Side Badge */}
      <div className="nr-side-badge" aria-hidden="true">
        <span>PS.</span>
        <span className="nr-side-badge-label">Developer</span>
      </div>

      {/* Bottom Floating Pill Navbar */}
      <nav className="nr-navbar" aria-label="Primary">
        <div className="nr-navbar-pill">
          <a href="#home" className={`nr-navbar-home ${activeSection === "home" ? "is-active" : ""}`} aria-label="Home">
            <Home size={18} />
          </a>
          {NAV_ITEMS.map((item) => (
            <a key={item.label} href={item.href}
              className={`nr-navbar-link ${activeSection === item.href.slice(1) ? "is-active" : ""}`}>
              {item.label}
              {item.label === "Projects" && <ArrowRight size={12} style={{ marginLeft: 2 }} />}
            </a>
          ))}
          <a className="nr-navbar-cta" href="#contact">Contact me</a>
        </div>
      </nav>

      <main>
        {/* ═══ HERO ═══ */}
        <section className="nr-hero" id="home">
          <motion.div className="nr-hero-descriptor-row"
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}>
            <span>Full Stack Developer</span>
            <span>Builder &amp; Creator</span>
          </motion.div>

          <div className="nr-hero-split">
            <motion.h1 className="nr-hero-name-left"
              initial={{ opacity: 0, x: -80 }} animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}>
              PAVAN
            </motion.h1>

            <motion.div className="nr-hero-photo"
              initial={{ opacity: 0, scale: 0.8, y: 30 }} animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}>
              <img src="/pavan.png" alt="Pavan Saran — Full Stack Developer" />
            </motion.div>

            <motion.h1 className="nr-hero-name-right"
              initial={{ opacity: 0, x: 80 }} animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}>
              SARAN
            </motion.h1>
          </div>

          <motion.div className="nr-hero-bottom-row"
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.5 }}>
            <div className="nr-hero-available">
              <span className="nr-live-dot" />
              Available for 2025–26
            </div>
            <span className="nr-hero-location">Visakhapatnam, India – {localTime} IST</span>
          </motion.div>
        </section>

        {/* ═══ MARQUEE ═══ */}
        <section className="nr-tape-wrap" aria-hidden="true">
          <div className="nr-tape-track">
            {tickerItems.map((item, index) => (
              <p key={`${item}-${index}`}>{item}<Sparkles size={12} /></p>
            ))}
          </div>
        </section>

        {/* ═══ SKILLS ═══ */}
        <section className="nr-section" id="skills">
          <div className="nr-section-head">
            <p className="nr-section-kicker">/ Services, Skills, Abilities</p>
            <h2>What I do <span>best?</span></h2>
            <p>I lead ideas from concept to launch, with emphasis on usability, performance, and long-term maintainability.</p>
          </div>

          <div className="nr-services-grid">
            {SERVICES.map((service) => (
              <article className="nr-service-card" key={service.number}>
                <span className="nr-service-tag">{service.tag}</span>
                <div className="nr-service-header">
                  <p className="nr-service-number">{service.number}.</p>
                  <h3>{service.title}</h3>
                </div>
                <p className="nr-service-desc">{service.description}</p>
                <div className="nr-chip-row">
                  {service.tools.map((tool) => (<span key={tool}>{tool}</span>))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ═══ ABOUT ═══ */}
        <section className="nr-section" id="about">
          <div className="nr-section-head">
            <p className="nr-section-kicker">/ About Me</p>
            <h2>Designer mindset, <span>developer execution</span></h2>
            <p>I am a full-stack developer who enjoys crafting products from both the technical and visual perspective.</p>
          </div>

          <div className="nr-about-highlight-text">
            {ABOUT_TEXT.split(" ").map((word, i) => (
              <span className="nr-about-word" key={i}>{word}{" "}</span>
            ))}
          </div>

          <div className="nr-stats-marquee">
            <div className="nr-stats-track">
              <span>4+ Projects Shipped</span><span>·</span>
              <span>Full Stack MERN</span><span>·</span>
              <span>Realtime Socket.io</span><span>·</span>
              <span>Open Source Contributor</span><span>·</span>
              <span>Video Editor</span><span>·</span>
              <span>B.Tech EEE Student</span><span>·</span>
              <span>4+ Projects Shipped</span><span>·</span>
              <span>Full Stack MERN</span><span>·</span>
              <span>Realtime Socket.io</span><span>·</span>
              <span>Open Source Contributor</span><span>·</span>
              <span>Video Editor</span><span>·</span>
              <span>B.Tech EEE Student</span><span>·</span>
            </div>
          </div>

          <div className="nr-about-grid">
            <article className="nr-panel">
              <h3>Experience Snapshot</h3>
              <p>I build interfaces that stay fast under real usage, APIs that scale, and projects that communicate value clearly.</p>
              <ul className="nr-bullet-list">
                <li>Realtime architecture with Socket.io and map sync</li>
                <li>Role-based auth and secure flows in full-stack products</li>
                <li>Component-driven UI with consistent visual systems</li>
              </ul>
            </article>
            <article className="nr-panel">
              <h3>Core Stacks</h3>
              <div className="nr-skill-columns">
                {SKILL_GROUPS.map((group) => (
                  <div key={group.title}>
                    <h4>{group.title}</h4>
                    <div className="nr-chip-row">
                      {group.items.map((item) => (<span key={item}>{item}</span>))}
                    </div>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </section>

        {/* ═══ PROJECTS ═══ */}
        <section className="nr-section" id="projects">
          <div className="nr-section-head">
            <p className="nr-section-kicker">/ Portfolio Projects</p>
            <h2>Selected <span>Work</span></h2>
            <p>A carefully picked showcase of projects that highlight my commitment to building real, functional products.</p>
          </div>

          <div className="nr-project-stack">
            {PROJECTS.map((project, index) => (
              <article className={`nr-project ${index % 2 === 1 ? "nr-project-reverse" : ""}`} key={project.title}>
                <div className="nr-project-media">
                  <img alt={project.title} src={project.image} />
                  <span className="nr-project-number">{project.number}</span>
                </div>
                <div className="nr-project-body">
                  <p className="nr-project-type">{project.type}</p>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="nr-chip-row">
                    {project.stacks.map((stack) => (<span key={stack}>{stack}</span>))}
                  </div>
                  <div className="nr-project-links">
                    <a href={project.live} rel="noreferrer" target="_blank">Live<ArrowUpRight size={15} /></a>
                    <a href={project.github} rel="noreferrer" target="_blank">Repo<Github size={15} /></a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ═══ CAREER ═══ */}
        <section className="nr-section">
          <div className="nr-section-head">
            <p className="nr-section-kicker">/ Career</p>
            <h2>My impact <span>over the years</span></h2>
            <p>Education foundation, self-driven execution, and project experience across frontend, backend, and realtime systems.</p>
          </div>
          <div className="nr-career-list">
            {CAREER_ITEMS.map((item) => (
              <article className="nr-career-row" key={`${item.role}-${item.period}`}>
                <p>{item.period}</p>
                <h3>{item.role}</h3>
                <h4>{item.place}</h4>
                <span>{item.location}</span>
              </article>
            ))}
          </div>
        </section>

        {/* ═══ REVIEWS ═══ */}
        <section className="nr-section" id="reviews">
          <div className="nr-section-head">
            <p className="nr-section-kicker">/ Community Trust – Testimonials</p>
            <h2>What people <span>say</span></h2>
            <p>A few thoughts from people who have experienced the value of working together.</p>
          </div>
          <div className="nr-testimonials-grid">
            {TESTIMONIALS.map((t, i) => (
              <article className="nr-testimonial-card" key={i}>
                <div className="nr-stars">
                  {[...Array(5)].map((_, j) => (<Star key={j} size={16} fill="#E27500" color="#E27500" />))}
                </div>
                <p className="nr-testimonial-text">{t.text}</p>
                <div className="nr-testimonial-footer">
                  <h4>{t.name}</h4>
                  <span>{t.role}</span>
                  <span className="nr-testimonial-date">{t.date}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ═══ CONTACT ═══ */}
        <section className="nr-section" id="contact">
          <div className="nr-section-head">
            <p className="nr-section-kicker">/ Contact Information</p>
            <h2>Let&apos;s get <span>started</span></h2>
            <p>Share your goal, timeline, and context. I&apos;ll reply with the best next step for your project.</p>
          </div>

          <div className="nr-contact-grid">
            <article className="nr-panel">
              <h3>Direct Channels</h3>
              <div className="nr-contact-list">
                {CONTACT_CHANNELS.map((channel) => {
                  const Icon = channel.icon;
                  return (
                    <a href={channel.href} key={channel.label}
                      rel={channel.href.startsWith("http") ? "noreferrer" : undefined}
                      target={channel.href.startsWith("http") ? "_blank" : undefined}>
                      <Icon size={16} />
                      <div>
                        <p>{channel.label}</p>
                        <span>{channel.value}</span>
                      </div>
                      <ArrowUpRight size={14} />
                    </a>
                  );
                })}
              </div>
            </article>

            <article className="nr-panel">
              <h3>How can I help?</h3>
              <form className="nr-contact-form" onSubmit={handleContactSubmit}>
                <div>
                  <label htmlFor="name">Your Full Name</label>
                  <input id="name" name="name" onChange={handleInputChange} placeholder="Pavan Saran" required type="text" value={formData.name} />
                </div>
                <div className="nr-form-two-col">
                  <div>
                    <label htmlFor="phone">Phone Number</label>
                    <input id="phone" name="phone" onChange={handleInputChange} placeholder="+91 XXXXX XXXXX" required type="tel" value={formData.phone} />
                  </div>
                  <div>
                    <label htmlFor="email">Your E-mail Address</label>
                    <input id="email" name="email" onChange={handleInputChange} placeholder="you@example.com" required type="email" value={formData.email} />
                  </div>
                </div>
                <div className="nr-form-two-col">


                </div>
                <div>
                  <label htmlFor="message">More Info</label>
                  <textarea id="message" name="message" onChange={handleInputChange} placeholder="Project goal, relevant links, timeline, and anything helpful" required rows={6} value={formData.message} />
                </div>
                {submitState.type !== "idle" && (
                  <p className={`nr-form-state ${submitState.type === "success" ? "nr-form-state-success" : "nr-form-state-error"}`}>
                    {submitState.message}
                  </p>
                )}
                <button className="nr-btn nr-btn-dark nr-submit-btn" disabled={isSubmitting} type="submit">
                  {isSubmitting ? "Sending..." : "Submit"}<Send size={15} />
                </button>
              </form>
            </article>
          </div>
        </section>
      </main>

      {/* ═══ FOOTER ═══ */}
      <footer className="nr-footer">
        <div className="nr-footer-marquee">
          <div>
            <p>Let&apos;s work together</p><p>★</p>
            <p>Let&apos;s work together</p><p>★</p>
            <p>Let&apos;s work together</p><p>★</p>
            <p>Let&apos;s work together</p><p>★</p>
            <p>Let&apos;s work together</p><p>★</p>
            <p>Let&apos;s work together</p><p>★</p>
          </div>
        </div>
        <div className="nr-footer-name" aria-hidden="true">
          <span>PAVAN</span>
          <span>SARAN</span>
        </div>
        <div className="nr-footer-bottom">
          <p>© {new Date().getFullYear()} Pavan Saran. All rights reserved.</p>
          <span>Based in Visakhapatnam, India</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
