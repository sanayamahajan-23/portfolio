import { useState, useEffect, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

// ── EmailJS config ──────────────────────────────────────────────
// Replace these three values after signing up at https://emailjs.com
const EMAILJS_SERVICE_ID  = "YOUR_SERVICE_ID";
const EMAILJS_TEMPLATE_ID = "YOUR_TEMPLATE_ID";
const EMAILJS_PUBLIC_KEY  = "YOUR_PUBLIC_KEY";

// ── Data ────────────────────────────────────────────────────────
const SKILLS = [
  { cat: "Core",     items: ["HTML5", "CSS3", "JavaScript (ES6+)"] },
  { cat: "Frameworks", items: ["React.js", "Next.js (learning)", "Tailwind CSS"] },
  { cat: "Backend",  items: ["Node.js (basic)", "MongoDB (basic)", "REST APIs"] },
  { cat: "Creative", items: ["Three.js", "Leaflet.js", "360° Web Experiences"] },
  { cat: "Tools",    items: ["Git & GitHub", "Vercel", "Figma (basics)"] },
];

const PROJECTS = [
  {
    id: 1,
    title: "3D Campus Explorer",
    desc: "Immersive 360° campus walkthrough built with Three.js and real photos captured via Google Street View. Navigate rooms and outdoor spaces in the browser.",
    tech: ["Three.js", "JavaScript", "360° Photography"],
    type: "Creative / Interactive",
    color: "#7C3AED",
    icon: "🌐",
    github: "#",
    live: "#",
    video: null,
    note: null,
  },
  {
    id: 2,
    title: "Campus Navigation System",
    desc: "Interactive map-based navigation for a university campus. Uses Leaflet.js with custom markers, path routing and real geographic data.",
    tech: ["Leaflet.js", "JavaScript", "GeoJSON"],
    type: "Mapping / Interactive",
    color: "#059669",
    icon: "🗺️",
    github: "#",
    live: "#",
    video: null,
    note: null,
  },
  {
    id: 3,
    title: "Samridhi Insurance Services",
    desc: "Professional insurance company website — fully delivered and live for the client. Clean layout, service pages and contact flow.",
    tech: ["HTML", "CSS", "JavaScript"],
    type: "Client Website · Live",
    color: "#0369A1",
    icon: "🛡️",
    github: null,
    live: "https://samridhiinsuranceservices.com",
    video: null,
    note: "✅ Live client project",
  },
  {
    id: 4,
    title: "Netflix Frontend Clone",
    desc: "Pixel-accurate clone of the Netflix landing page with responsive design, hero section, FAQ accordion and multi-row content grid.",
    tech: ["React.js", "CSS", "Responsive Design"],
    type: "UI Clone",
    color: "#DC2626",
    icon: "🎬",
    github: "#",
    live: "#",
    video: null,
    note: null,
  },
  {
    id: 5,
    title: "QR Code Generator",
    desc: "Generate QR codes instantly for any URL or text. Download as PNG. Built as a fast, single-page utility.",
    tech: ["React.js", "qrcode.js", "CSS"],
    type: "Utility Tool",
    color: "#7C3AED",
    icon: "⬛",
    github: "#",
    live: "#",
    video: null,
    note: null,
  },
  {
    id: 6,
    title: "Car Accessories Store",
    desc: "E-commerce style website for a car accessories business. Product listings, cart UI and category filtering.",
    tech: ["HTML", "CSS", "JavaScript"],
    type: "Client Project",
    color: "#B45309",
    icon: "🚗",
    github: "#",
    live: null,
    video: "#",
    note: "⚠️ Client did not renew hosting — demo video",
  },
  {
    id: 7,
    title: "CCI Designs",
    desc: "Creative design studio website with portfolio showcase, service listings and a contact form.",
    tech: ["HTML", "CSS", "JavaScript"],
    type: "Client Project",
    color: "#BE185D",
    icon: "🎨",
    github: "#",
    live: null,
    video: "#",
    note: "⚠️ Client did not renew hosting — demo video",
  },
  {
    id: 8,
    title: "Yatra Travel",
    desc: "Travel agency website with destination cards, itinerary sections and booking inquiry form.",
    tech: ["HTML", "CSS", "JavaScript"],
    type: "Client Project",
    color: "#0891B2",
    icon: "✈️",
    github: "#",
    live: null,
    video: "#",
    note: "⚠️ Client did not renew hosting — demo video",
  },
];

const NAV = ["Home", "About", "Projects", "Skills", "Open Source", "Contact"];

// ── Helpers ─────────────────────────────────────────────────────
function FadeIn({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ── Main Component ───────────────────────────────────────────────
export default function Portfolio() {
  const [activeNav, setActiveNav]   = useState("Home");
  const [menuOpen, setMenuOpen]     = useState(false);
  const [filter, setFilter]         = useState("All");
  const [form, setForm]             = useState({ name: "", email: "", message: "" });
  const [sending, setSending]       = useState(false);
  const [sent, setSent]             = useState(false);
  const [sendError, setSendError]   = useState("");

  // Load EmailJS SDK once
  useEffect(() => {
    const s = document.createElement("script");
    s.src = "https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js";
    s.onload = () => window.emailjs?.init(EMAILJS_PUBLIC_KEY);
    document.head.appendChild(s);
  }, []);

  // Scroll spy
  useEffect(() => {
    const handler = () => {
      const sections = NAV.map(n => document.getElementById(n.toLowerCase().replace(" ", "-")));
      const scrollY = window.scrollY + 120;
      sections.forEach((sec, i) => {
        if (sec && scrollY >= sec.offsetTop) setActiveNav(NAV[i]);
      });
    };
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const scrollTo = id => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const projectTypes = ["All", ...Array.from(new Set(PROJECTS.map(p => p.type.split(" · ")[0])))];
  const filtered = filter === "All" ? PROJECTS : PROJECTS.filter(p => p.type.includes(filter));

  const handleSend = async () => {
    if (!form.name || !form.email || !form.message) return;
    setSending(true); setSendError("");
    try {
      await window.emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
        from_name: form.name,
        reply_to:  form.email,
        message:   form.message,
      });
      setSent(true);
      setForm({ name: "", email: "", message: "" });
    } catch {
      setSendError("Something went wrong. Please try emailing directly.");
    } finally {
      setSending(false);
    }
  };

  // ── Styles (Tailwind via CDN) ────────────────────────────────
  return (
    <>
      {/* Tailwind CDN */}
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/tailwindcss@3.4.1/base.css" />
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
        *{box-sizing:border-box;margin:0;padding:0}
        html{scroll-behavior:smooth}
        body{font-family:'DM Sans',sans-serif;background:#0a0a0f;color:#e8e6f0;line-height:1.7}
        h1,h2,h3,h4{font-family:'Syne',sans-serif}
        ::-webkit-scrollbar{width:4px}
        ::-webkit-scrollbar-track{background:#0a0a0f}
        ::-webkit-scrollbar-thumb{background:#7C3AED;border-radius:2px}
        .glass{background:rgba(255,255,255,0.04);backdrop-filter:blur(12px);border:1px solid rgba(255,255,255,0.08)}
        .glow{box-shadow:0 0 40px rgba(124,58,237,0.15)}
        .tag{display:inline-block;padding:3px 10px;border-radius:999px;font-size:12px;font-weight:500;background:rgba(124,58,237,0.15);color:#a78bfa;border:1px solid rgba(124,58,237,0.25)}
        input,textarea{width:100%;padding:12px 16px;background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.1);border-radius:10px;color:#e8e6f0;font-family:'DM Sans',sans-serif;font-size:15px;outline:none;transition:border-color .2s}
        input:focus,textarea:focus{border-color:#7C3AED}
        ::placeholder{color:rgba(255,255,255,0.3)}
        .nav-dot::after{content:'';display:block;width:4px;height:4px;border-radius:50%;background:#7C3AED;margin:2px auto 0}
      `}</style>

      {/* ── NAV ── */}
      <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100 }}
        className="glass" >
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "14px 24px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <motion.span
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            style={{ fontFamily: "Syne", fontWeight: 800, fontSize: 20, color: "#a78bfa", letterSpacing: "-0.5px" }}
          >
            sanaya.
          </motion.span>

          {/* Desktop nav */}
          <div style={{ display: "flex", gap: 32 }} className="hidden md:flex">
            {NAV.map(n => (
              <button key={n}
                onClick={() => scrollTo(n.toLowerCase().replace(" ", "-"))}
                style={{ background: "none", border: "none", cursor: "pointer", color: activeNav === n ? "#a78bfa" : "rgba(255,255,255,0.55)", fontFamily: "DM Sans", fontSize: 14, fontWeight: 500, transition: "color .2s" }}
                className={activeNav === n ? "nav-dot" : ""}
              >{n}</button>
            ))}
          </div>

          {/* Mobile hamburger */}
          <button onClick={() => setMenuOpen(v => !v)}
            style={{ background: "none", border: "none", cursor: "pointer", color: "#e8e6f0", fontSize: 22, display: "none" }}
            className="block md:hidden">☰</button>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} style={{ overflow: "hidden" }}>
              <div style={{ padding: "12px 24px 20px", display: "flex", flexDirection: "column", gap: 16 }}>
                {NAV.map(n => (
                  <button key={n} onClick={() => scrollTo(n.toLowerCase().replace(" ", "-"))}
                    style={{ background: "none", border: "none", cursor: "pointer", color: activeNav === n ? "#a78bfa" : "rgba(255,255,255,0.7)", fontFamily: "DM Sans", fontSize: 16, textAlign: "left" }}>
                    {n}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* ── HERO ── */}
      <section id="home" style={{ minHeight: "100vh", display: "flex", alignItems: "center", padding: "100px 24px 60px", position: "relative", overflow: "hidden" }}>
        {/* Background orbs */}
        <div style={{ position: "absolute", top: "20%", left: "60%", width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(124,58,237,0.12) 0%, transparent 70%)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", top: "60%", left: "10%", width: 300, height: 300, borderRadius: "50%", background: "radial-gradient(circle, rgba(5,150,105,0.08) 0%, transparent 70%)", pointerEvents: "none" }} />

        <div style={{ maxWidth: 1100, margin: "0 auto", width: "100%" }}>
          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            style={{ color: "#a78bfa", fontFamily: "Syne", fontSize: 14, letterSpacing: 3, textTransform: "uppercase", marginBottom: 16 }}
          >Frontend Developer</motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.8, ease: [0.22,1,0.36,1] }}
            style={{ fontSize: "clamp(44px, 7vw, 88px)", fontWeight: 800, lineHeight: 1.05, letterSpacing: "-2px", marginBottom: 24 }}
          >
            Hi, I'm<br />
            <span style={{ color: "#a78bfa" }}>Sanaya</span><br />
            Mahajan.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
            style={{ fontSize: 18, color: "rgba(255,255,255,0.6)", maxWidth: 500, marginBottom: 40, lineHeight: 1.8 }}
          >
            I build websites that feel alive — from immersive 3D campus explorers to clean business sites. React · Three.js · Leaflet.js · and a love for getting the details right.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.65 }}
            style={{ display: "flex", gap: 16, flexWrap: "wrap" }}
          >
            <button onClick={() => scrollTo("projects")}
              style={{ padding: "14px 32px", background: "#7C3AED", border: "none", borderRadius: 10, color: "#fff", fontFamily: "Syne", fontWeight: 700, fontSize: 15, cursor: "pointer", transition: "transform .15s, box-shadow .15s" }}
              onMouseOver={e => { e.target.style.transform = "translateY(-2px)"; e.target.style.boxShadow = "0 8px 30px rgba(124,58,237,0.4)"; }}
              onMouseOut={e => { e.target.style.transform = "none"; e.target.style.boxShadow = "none"; }}>
              View My Work
            </button>
            <button onClick={() => scrollTo("contact")}
              style={{ padding: "14px 32px", background: "transparent", border: "1px solid rgba(255,255,255,0.2)", borderRadius: 10, color: "#e8e6f0", fontFamily: "Syne", fontWeight: 600, fontSize: 15, cursor: "pointer", transition: "border-color .2s" }}
              onMouseOver={e => e.target.style.borderColor = "#a78bfa"}
              onMouseOut={e => e.target.style.borderColor = "rgba(255,255,255,0.2)"}>
              Contact Me
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}
            style={{ marginTop: 60, display: "flex", gap: 32, flexWrap: "wrap" }}
          >
            {[["8+", "Projects Built"], ["1", "Live Client Site"], ["GSSOC", "Open Source"]].map(([n, l]) => (
              <div key={l}>
                <p style={{ fontFamily: "Syne", fontWeight: 800, fontSize: 28, color: "#a78bfa" }}>{n}</p>
                <p style={{ fontSize: 13, color: "rgba(255,255,255,0.45)", letterSpacing: 1 }}>{l}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" style={{ padding: "100px 24px", background: "rgba(255,255,255,0.015)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <FadeIn><p style={{ color: "#a78bfa", fontFamily: "Syne", fontSize: 13, letterSpacing: 3, textTransform: "uppercase", marginBottom: 8 }}>About Me</p></FadeIn>
          <FadeIn delay={0.1}><h2 style={{ fontFamily: "Syne", fontWeight: 800, fontSize: "clamp(30px, 4vw, 48px)", marginBottom: 40, letterSpacing: "-1px" }}>The person behind the code</h2></FadeIn>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 40 }}>
            <FadeIn delay={0.15}>
              <p style={{ fontSize: 16, color: "rgba(255,255,255,0.7)", lineHeight: 1.9, marginBottom: 20 }}>
                I'm a final-year B.Tech student (May 2025 exams just done!) specialising in frontend development. I got my start building real websites for clients through my cousin's agency — car accessories shops, insurance companies, creative studios — and fell in love with the craft.
              </p>
              <p style={{ fontSize: 16, color: "rgba(255,255,255,0.7)", lineHeight: 1.9 }}>
                What sets my work apart is a genuine curiosity for the unusual — I've built a 360° 3D campus explorer with Three.js and a full map-based navigation system with Leaflet.js. I also contribute to open source through GirlScript Summer of Code (GSSOC).
              </p>
            </FadeIn>

            <FadeIn delay={0.25}>
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                {[
                  { icon: "🎓", title: "B.Tech (Final Year)", sub: "Computer Science" },
                  { icon: "💼", title: "Freelance Developer", sub: "React · Three.js · Leaflet.js" },
                  { icon: "🌱", title: "GSSOC Contributor", sub: "Open Source — Frontend" },
                  { icon: "🛡️", title: "Live Client Work", sub: "samridhiinsuranceservices.com" },
                ].map(({ icon, title, sub }) => (
                  <div key={title} className="glass" style={{ padding: "16px 20px", borderRadius: 12, display: "flex", alignItems: "center", gap: 16 }}>
                    <span style={{ fontSize: 24 }}>{icon}</span>
                    <div>
                      <p style={{ fontFamily: "Syne", fontWeight: 600, fontSize: 15 }}>{title}</p>
                      <p style={{ fontSize: 13, color: "rgba(255,255,255,0.45)" }}>{sub}</p>
                    </div>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── PROJECTS ── */}
      <section id="projects" style={{ padding: "100px 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <FadeIn><p style={{ color: "#a78bfa", fontFamily: "Syne", fontSize: 13, letterSpacing: 3, textTransform: "uppercase", marginBottom: 8 }}>Projects</p></FadeIn>
          <FadeIn delay={0.1}><h2 style={{ fontFamily: "Syne", fontWeight: 800, fontSize: "clamp(30px, 4vw, 48px)", letterSpacing: "-1px", marginBottom: 12 }}>Things I've built</h2></FadeIn>
          <FadeIn delay={0.15}><p style={{ color: "rgba(255,255,255,0.5)", marginBottom: 40 }}>Real client work, creative experiments, and interactive experiences.</p></FadeIn>

          {/* Filter */}
          <FadeIn delay={0.2}>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 48 }}>
              {projectTypes.map(t => (
                <button key={t} onClick={() => setFilter(t)}
                  style={{ padding: "8px 18px", borderRadius: 999, border: filter === t ? "1px solid #7C3AED" : "1px solid rgba(255,255,255,0.1)", background: filter === t ? "rgba(124,58,237,0.2)" : "transparent", color: filter === t ? "#a78bfa" : "rgba(255,255,255,0.5)", fontFamily: "DM Sans", fontSize: 13, fontWeight: 500, cursor: "pointer", transition: "all .2s" }}>
                  {t}
                </button>
              ))}
            </div>
          </FadeIn>

          <motion.div layout style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 24 }}>
            <AnimatePresence>
              {filtered.map((p, i) => (
                <motion.div key={p.id} layout
                  initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35, delay: i * 0.06 }}
                  className="glass glow"
                  style={{ borderRadius: 16, padding: 28, position: "relative", overflow: "hidden", cursor: "default" }}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                >
                  {/* Color accent top bar */}
                  <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: p.color, opacity: 0.8 }} />

                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                    <span style={{ fontSize: 32 }}>{p.icon}</span>
                    <span style={{ fontSize: 11, color: "rgba(255,255,255,0.35)", fontFamily: "Syne", letterSpacing: 1, textTransform: "uppercase", textAlign: "right" }}>{p.type}</span>
                  </div>

                  <h3 style={{ fontFamily: "Syne", fontWeight: 700, fontSize: 20, marginBottom: 10, color: "#e8e6f0" }}>{p.title}</h3>
                  <p style={{ fontSize: 14, color: "rgba(255,255,255,0.55)", lineHeight: 1.75, marginBottom: 16 }}>{p.desc}</p>

                  {p.note && (
                    <p style={{ fontSize: 12, color: "rgba(255,255,255,0.35)", marginBottom: 12, fontStyle: "italic" }}>{p.note}</p>
                  )}

                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 20 }}>
                    {p.tech.map(t => <span key={t} className="tag">{t}</span>)}
                  </div>

                  <div style={{ display: "flex", gap: 12 }}>
                    {p.github && (
                      <a href={p.github} target="_blank" rel="noreferrer"
                        style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", textDecoration: "none", display: "flex", alignItems: "center", gap: 5, transition: "color .2s" }}
                        onMouseOver={e => e.currentTarget.style.color = "#a78bfa"}
                        onMouseOut={e => e.currentTarget.style.color = "rgba(255,255,255,0.5)"}>
                        ⌥ GitHub
                      </a>
                    )}
                    {p.live && (
                      <a href={p.live} target="_blank" rel="noreferrer"
                        style={{ fontSize: 13, color: "#a78bfa", textDecoration: "none", display: "flex", alignItems: "center", gap: 5, fontWeight: 600 }}>
                        ↗ Live
                      </a>
                    )}
                    {p.video && !p.live && (
                      <a href={p.video} target="_blank" rel="noreferrer"
                        style={{ fontSize: 13, color: "#a78bfa", textDecoration: "none", fontWeight: 600 }}>
                        ▶ Watch Demo
                      </a>
                    )}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* ── SKILLS ── */}
      <section id="skills" style={{ padding: "100px 24px", background: "rgba(255,255,255,0.015)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <FadeIn><p style={{ color: "#a78bfa", fontFamily: "Syne", fontSize: 13, letterSpacing: 3, textTransform: "uppercase", marginBottom: 8 }}>Skills</p></FadeIn>
          <FadeIn delay={0.1}><h2 style={{ fontFamily: "Syne", fontWeight: 800, fontSize: "clamp(30px, 4vw, 48px)", letterSpacing: "-1px", marginBottom: 48 }}>What I work with</h2></FadeIn>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 20 }}>
            {SKILLS.map((s, i) => (
              <FadeIn key={s.cat} delay={i * 0.08}>
                <div className="glass" style={{ borderRadius: 14, padding: "20px 22px" }}>
                  <p style={{ fontFamily: "Syne", fontWeight: 700, fontSize: 13, color: "#a78bfa", letterSpacing: 2, textTransform: "uppercase", marginBottom: 14 }}>{s.cat}</p>
                  <ul style={{ listStyle: "none" }}>
                    {s.items.map(item => (
                      <li key={item} style={{ fontSize: 14, color: "rgba(255,255,255,0.7)", padding: "4px 0", borderBottom: "1px solid rgba(255,255,255,0.05)", display: "flex", alignItems: "center", gap: 8 }}>
                        <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#7C3AED", flexShrink: 0 }} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── OPEN SOURCE ── */}
      <section id="open-source" style={{ padding: "100px 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <FadeIn><p style={{ color: "#a78bfa", fontFamily: "Syne", fontSize: 13, letterSpacing: 3, textTransform: "uppercase", marginBottom: 8 }}>Open Source</p></FadeIn>
          <FadeIn delay={0.1}><h2 style={{ fontFamily: "Syne", fontWeight: 800, fontSize: "clamp(30px, 4vw, 48px)", letterSpacing: "-1px", marginBottom: 16 }}>GirlScript Summer of Code</h2></FadeIn>

          <FadeIn delay={0.2}>
            <div className="glass" style={{ borderRadius: 20, padding: "36px 40px", maxWidth: 680 }}>
              <div style={{ display: "flex", gap: 20, alignItems: "flex-start", flexWrap: "wrap" }}>
                <div style={{ width: 56, height: 56, borderRadius: 14, background: "rgba(124,58,237,0.15)", border: "1px solid rgba(124,58,237,0.25)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, flexShrink: 0 }}>🌸</div>
                <div>
                  <h3 style={{ fontFamily: "Syne", fontWeight: 700, fontSize: 20, marginBottom: 8 }}>GSSOC Contributor</h3>
                  <p style={{ fontSize: 15, color: "rgba(255,255,255,0.6)", lineHeight: 1.8, marginBottom: 16 }}>
                    Contributed frontend improvements to open source projects as part of GirlScript Summer of Code — working in real codebases, collaborating with teams via pull requests, code reviews and issues.
                  </p>
                  <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                    <span className="tag">Frontend</span>
                    <span className="tag">Pull Requests</span>
                    <span className="tag">HTML / CSS / JS</span>
                  </div>
                </div>
              </div>
              <div style={{ marginTop: 28, paddingTop: 24, borderTop: "1px solid rgba(255,255,255,0.07)" }}>
                <a href="https://github.com/sanayamahajan-23" target="_blank" rel="noreferrer"
                  style={{ color: "#a78bfa", fontSize: 14, fontWeight: 600, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 8 }}>
                  View GitHub Profile ↗
                </a>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" style={{ padding: "100px 24px 120px", background: "rgba(255,255,255,0.015)" }}>
        <div style={{ maxWidth: 600, margin: "0 auto" }}>
          <FadeIn><p style={{ color: "#a78bfa", fontFamily: "Syne", fontSize: 13, letterSpacing: 3, textTransform: "uppercase", marginBottom: 8 }}>Contact</p></FadeIn>
          <FadeIn delay={0.1}><h2 style={{ fontFamily: "Syne", fontWeight: 800, fontSize: "clamp(30px, 4vw, 48px)", letterSpacing: "-1px", marginBottom: 12 }}>Let's work together</h2></FadeIn>
          <FadeIn delay={0.15}><p style={{ color: "rgba(255,255,255,0.5)", marginBottom: 48 }}>Have a website in mind? I'd love to hear about it.</p></FadeIn>

          <FadeIn delay={0.2}>
            <div className="glass" style={{ borderRadius: 20, padding: "36px 40px" }}>
              {sent ? (
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                  style={{ textAlign: "center", padding: "20px 0" }}>
                  <div style={{ fontSize: 48, marginBottom: 16 }}>✅</div>
                  <h3 style={{ fontFamily: "Syne", fontWeight: 700, fontSize: 22, marginBottom: 8 }}>Message sent!</h3>
                  <p style={{ color: "rgba(255,255,255,0.55)" }}>I'll get back to you soon.</p>
                  <button onClick={() => setSent(false)}
                    style={{ marginTop: 24, background: "none", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 8, color: "rgba(255,255,255,0.6)", padding: "10px 24px", cursor: "pointer", fontFamily: "DM Sans" }}>
                    Send another
                  </button>
                </motion.div>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                    <div>
                      <label style={{ fontSize: 13, color: "rgba(255,255,255,0.45)", display: "block", marginBottom: 8 }}>Your Name</label>
                      <input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="Priya Sharma" />
                    </div>
                    <div>
                      <label style={{ fontSize: 13, color: "rgba(255,255,255,0.45)", display: "block", marginBottom: 8 }}>Email</label>
                      <input type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} placeholder="priya@example.com" />
                    </div>
                  </div>
                  <div>
                    <label style={{ fontSize: 13, color: "rgba(255,255,255,0.45)", display: "block", marginBottom: 8 }}>Message</label>
                    <textarea rows={5} value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} placeholder="Hi Sanaya, I need a website for..." style={{ resize: "vertical" }} />
                  </div>

                  {sendError && <p style={{ color: "#f87171", fontSize: 13 }}>{sendError}</p>}

                  <button onClick={handleSend} disabled={sending || !form.name || !form.email || !form.message}
                    style={{ padding: "14px", background: form.name && form.email && form.message ? "#7C3AED" : "rgba(124,58,237,0.3)", border: "none", borderRadius: 10, color: "#fff", fontFamily: "Syne", fontWeight: 700, fontSize: 15, cursor: form.name && form.email && form.message ? "pointer" : "not-allowed", transition: "all .2s" }}>
                    {sending ? "Sending…" : "Send Message →"}
                  </button>
                </div>
              )}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ padding: "24px", textAlign: "center", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <p style={{ fontSize: 13, color: "rgba(255,255,255,0.25)" }}>
          Built by Sanaya Mahajan · React · Framer Motion · EmailJS
          <span style={{ margin: "0 12px" }}>·</span>
          <a href="https://github.com/sanayamahajan-23" target="_blank" rel="noreferrer" style={{ color: "#a78bfa", textDecoration: "none" }}>GitHub</a>
        </p>
      </footer>
    </>
  );
}
