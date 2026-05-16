"use client";
import { useEffect, useState } from "react";
import type { PointerEvent } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";

const navItems = ["About Us", "Practice Areas", "Our Approach", "Leadership", "Contact"];

const stats = [
  ["21+", "Years Combined Experience"],
  ["360°", "Advisory & Dispute Resolution Support"],
  ["Trusted", "Across Sectors"],
];

const practiceAreas = [
  {
    title: "Litigation & Dispute Resolution",
    text: "Strategic case assessment, dispute preparation, and court-facing representation.",
    code: "01",
  },
  {
    title: "Medical Negligence",
    text: "Focused advisory and claims strategy across sensitive healthcare disputes.",
    code: "02",
  },
  {
    title: "Technology, Media & Telecommunication",
    text: "Counsel for platform, content, telecom, and technology-led commercial matters.",
    code: "03",
  },
  {
    title: "Data Privacy & Protection",
    text: "Risk-aware guidance for privacy obligations, data handling, and breach response.",
    code: "04",
  },
  {
    title: "Commercial Contracts",
    text: "Clear drafting, negotiation support, and enforcement strategy for business agreements.",
    code: "05",
  },
  {
    title: "Regulatory Compliance & Ethics",
    text: "Practical governance advice where reputation, duty, and scrutiny intersect.",
    code: "06",
  },
];

const approach = [
  {
    label: "01",
    title: "Pre-Dispute Strategy",
    text: "We identify exposure early, preserve leverage, and map a clear path before escalation begins.",
  },
  {
    label: "02",
    title: "Dispute Management",
    text: "We coordinate evidence, correspondence, negotiation posture, and risk decisions with discipline.",
  },
  {
    label: "03",
    title: "Courtroom Representation",
    text: "When litigation is necessary, we bring precise pleadings, focused advocacy, and steady resolve.",
  },
];

const leaders = [
  {
    name: "Aarlin Moncy",
    role: "Founder & Counsel",
    text: "Leads the firm with a practice shaped by advocacy, advisory judgment, and client protection.",
  },
  {
    name: "Priyadarshi Banerjee",
    role: "Advisor & Counsel",
    text: "Supports complex matters through strategic legal analysis and dispute-focused counsel.",
  },
];

function anchorFor(label: string) {
  return `#${label.toLowerCase().replaceAll(" ", "-")}`;
}

function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 36);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <div className="header-inner">
        <a className="brand" href="#top" aria-label="Pathway Counsel home">
          <img src="/assets/pathway-logo.png" alt="" />
        </a>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a key={item} href={anchorFor(item)}>
              {item}
            </a>
          ))}
        </nav>
        <a className="header-cta" href="#contact">
          Speak to an Expert
        </a>
      </div>
    </header>
  );
}

function Hero() {
  const reduced = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const springX = useSpring(pointerX, { stiffness: 45, damping: 24 });
  const springY = useSpring(pointerY, { stiffness: 45, damping: 24 });
  const bridgeX = useTransform(springX, [-1, 1], reduced ? [0, 0] : [10, -10]);
  const bridgeY = useTransform(springY, [-1, 1], reduced ? [0, 0] : [8, -8]);
  const hazeX = useTransform(springX, [-1, 1], reduced ? [0, 0] : [-8, 8]);

  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    if (reduced || window.innerWidth < 900) return;
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <section id="top" className="hero" onPointerMove={onPointerMove}>
      <div className="hero-bg" />
      <motion.div className="hero-haze" style={{ x: hazeX }} />
      <motion.div className="hero-visual" style={{ x: bridgeX, y: bridgeY, z: -150, scale: 1.25 }}>
        <div className="hero-smoke" />
        <img
          src="/assets/hero-bridge.png"
          alt="A cable-stayed bridge at night, symbolizing legal protection and passage."
        />
        <span className="lamp-glow glow-one" />
        <span className="lamp-glow glow-two" />
      </motion.div>
      <div className="hero-inner">
        <motion.p
          className="eyebrow"
          initial={reduced ? false : { opacity: 0, y: 16 }}
          animate={reduced ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          Litigation & Strategic Legal Advisory
        </motion.p>
        <h1>
          {["Standing in the Gap", "For Your Rights"].map((line, index) => (
            <motion.span
              key={line}
              initial={reduced ? false : { opacity: 0, y: 34 }}
              animate={reduced ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.16 + index * 0.16, ease: [0.22, 1, 0.36, 1] }}
            >
              {line}
            </motion.span>
          ))}
        </h1>
        <motion.p
          className="hero-copy"
          initial={reduced ? false : { opacity: 0, y: 20 }}
          animate={reduced ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.58, ease: [0.22, 1, 0.36, 1] }}
        >
          Strategic legal advisory and dispute resolution across complex practice areas. We protect
          rights, manage risk, and guide clients through high-stakes matters with clarity and resolve.
        </motion.p>
        <motion.div
          className="hero-actions"
          initial={reduced ? false : { opacity: 0, y: 20 }}
          animate={reduced ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.78, ease: [0.22, 1, 0.36, 1] }}
        >
          <a className="button button-primary" href="#contact">
            Speak to an Expert
          </a>
          <a className="button button-secondary" href="#practice-areas">
            Explore Practice Areas
          </a>
        </motion.div>
      </div>
    </section>
  );
}

function StatsBand() {
  return (
    <section className="stats-band" aria-label="Firm credentials">
      {stats.map(([value, label]) => (
        <motion.div
          className="stat"
          key={label}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.65 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <strong>{value}</strong>
          <span>{label}</span>
        </motion.div>
      ))}
    </section>
  );
}

function PracticeAreas() {
  return (
    <section id="practice-areas" className="section practice-section">
      <div className="section-kicker">Practice Areas</div>
      <div className="section-heading-row">
        <h2>Built for matters where structure, timing, and judgment decide the path.</h2>
        <p>
          Pathway Counsel brings advisory precision and litigation readiness across high-stakes
          disputes, regulated environments, and reputation-sensitive matters.
        </p>
      </div>
      <div className="practice-grid">
        {practiceAreas.map((area, index) => (
          <motion.article
            className="practice-card"
            key={area.title}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.32 }}
            transition={{ duration: 0.6, delay: index * 0.04, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="card-code">{area.code}</span>
            <h3>{area.title}</h3>
            <p>{area.text}</p>
            <span className="card-line" />
          </motion.article>
        ))}
      </div>
    </section>
  );
}

function Approach() {
  return (
    <section id="our-approach" className="section approach-section">
      <div className="approach-shell">
        <div>
          <div className="section-kicker dark">Our Approach</div>
          <h2>Procedural discipline for uncertain terrain.</h2>
          <p>
            The firm works from early strategy through final representation with a single objective:
            protect the client’s rights while preserving clarity at every decision point.
          </p>
        </div>
        <div className="approach-track">
          {approach.map((step, index) => (
            <motion.article
              className="approach-step"
              key={step.title}
              initial={{ opacity: 0.35, x: 22 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.55 }}
              transition={{ duration: 0.72, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <span>{step.label}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Leadership() {
  return (
    <section id="leadership" className="section leadership-section">
      <div className="section-kicker">Leadership</div>
      <div className="section-heading-row">
        <h2>Senior counsel for matters that require discretion and resolve.</h2>
        <p>
          Leadership is presented with restraint: focused legal judgment, measured advocacy, and
          client-first protection.
        </p>
      </div>
      <div className="leader-grid">
        {leaders.map((leader, index) => (
          <motion.article
            className="leader-card"
            key={leader.name}
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.72, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="portrait-frame" aria-hidden="true">
              <span>{leader.name.charAt(0)}</span>
            </div>
            <div>
              <h3>{leader.name}</h3>
              <p className="leader-role">{leader.role}</p>
              <p>{leader.text}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

function ClosingCta() {
  return (
    <section id="contact" className="closing-cta">
      <div className="closing-bridge" aria-hidden="true">
        <span />
      </div>
      <motion.div
        className="closing-content"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="eyebrow">Strategic Protection Starts Early</p>
        <h2>Let&apos;s Build the Right Path Forward</h2>
        <a className="button button-primary" href="mailto:contact@pathwaycounsel.com">
          Schedule a Consultation
        </a>
      </motion.div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <img src="/assets/pathway-logo.png" alt="" />
        </div>
        <div className="footer-links" aria-label="Footer practice links">
          {practiceAreas.slice(0, 4).map((area) => (
            <a key={area.title} href="#practice-areas">
              {area.title}
            </a>
          ))}
        </div>
        <address>
          <span>contact@pathwaycounsel.com</span>
          <span>New Delhi, India</span>
        </address>
        <div className="legal-links">
          <a href="#top">Privacy</a>
          <a href="#top">Terms</a>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <StatsBand />
        <PracticeAreas />
        <Approach />
        <Leadership />
        <ClosingCta />
      </main>
      <Footer />
    </>
  );
}

