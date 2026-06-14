import React, { useRef, useState, useEffect } from "react";
import { ArrowUpRight, Code2, Globe, Star } from "./Icons";

export function SplitReveal({ text, delay = 0, className = "" }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setInView(true);
      },
      { threshold: 0.2 },
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  const words = text.split(" ");
  return (
    <span
      ref={ref}
      className={className}
      style={{ display: "inline-block", overflow: "hidden" }}
    >
      {words.map((w, wi) => (
        <span
          key={wi}
          style={{
            display: "inline-block",
            overflow: "hidden",
            marginRight: "0.28em",
          }}
        >
          <span
            style={{
              display: "inline-block",
              transform: inView ? "translateY(0)" : "translateY(110%)",
              transition: `transform 0.75s cubic-bezier(0.23,1,0.32,1) ${delay + wi * 0.06}s`,
            }}
          >
            {w}
          </span>
        </span>
      ))}
    </span>
  );
}

export function Reveal({ children, delay = 0, y = 36, x = 0, scale = 1 }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setInView(true);
      },
      { threshold: 0.1 },
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView
          ? "none"
          : `translate(${x}px,${y}px) scale(${scale < 1 ? scale : 1})`,
        transition: `opacity 0.8s ease ${delay}s, transform 0.8s cubic-bezier(0.23,1,0.32,1) ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

export function MagBtn({ href, children, primary, external }) {
  const ref = useRef(null);
  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width / 2) * 0.25;
    const y = (e.clientY - r.top - r.height / 2) * 0.25;
    el.style.transform = `translate(${x}px,${y}px)`;
  };
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = "translate(0,0)";
  };
  return (
    <a
      ref={ref}
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        padding: "13px 30px",
        borderRadius: 100,
        textDecoration: "none",
        fontSize: 12,
        fontWeight: 700,
        fontFamily: "'DM Mono',monospace",
        letterSpacing: "1px",
        transition: "transform .4s cubic-bezier(0.23,1,0.32,1), box-shadow .3s",
        ...(primary
          ? {
              background: "linear-gradient(135deg,#00c6a7,#45aaf2)",
              color: "#05070c",
            }
          : {
              background: "transparent",
              border: "1px solid rgba(240,236,228,.15)",
              color: "rgba(240,236,228,.8)",
            }),
      }}
    >
      {children}
    </a>
  );
}

export function ProjectCard({ p, index, onViewVideo }) {
  const [hov, setHov] = useState(false);
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setInView(true);
      },
      { threshold: 0.08 },
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background:
          "linear-gradient(135deg, rgba(255,255,255,.02), rgba(0,198,167,.01))",
        border: `1.5px solid ${hov ? p.color + "60" : "rgba(255,255,255,.08)"}`,
        borderRadius: 20,
        overflow: "hidden",
        transition: "all .45s cubic-bezier(0.23,1,0.32,1)",
        transform: inView
          ? hov
            ? "translateY(-12px) scale(1.02)"
            : "translateY(0)"
          : "translateY(60px)",
        opacity: inView ? 1 : 0,
        transitionDelay: `${index * 0.07}s`,
        boxShadow: hov
          ? `0 32px 80px ${p.color}25, inset 0 1px 1px rgba(255,255,255,.05)`
          : "0 10px 30px rgba(0,0,0,.2)",
        position: "relative",
      }}
    >
      {p.featured && (
        <div
          style={{
            position: "absolute",
            top: 16,
            left: 16,
            zIndex: 3,
            display: "flex",
            alignItems: "center",
            gap: 6,
            background: "rgba(0,198,167,.95)",
            backdropFilter: "blur(12px)",
            color: "#05070c",
            fontSize: 9,
            fontWeight: 800,
            padding: "6px 14px",
            borderRadius: 100,
            letterSpacing: "2.5px",
            fontFamily: "'DM Mono',monospace",
            boxShadow: "0 8px 24px rgba(0,198,167,.3)",
          }}
        >
          <Star size={10} fill="#05070c" /> FEATURED
        </div>
      )}

      <div
        style={{
          position: "relative",
          height: 240,
          overflow: "hidden",
          background: "#0a0d14",
        }}
      >
        <img
          src={p.img}
          alt={p.title}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "top",
            transition: "transform .7s cubic-bezier(0.23,1,0.32,1)",
            transform: hov ? "scale(1.12)" : "scale(1)",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `linear-gradient(to bottom, transparent 30%, ${p.color}25 70%, rgba(5,7,12,.95) 100%)`,
            transition: "opacity .4s cubic-bezier(0.23,1,0.32,1)",
            opacity: hov ? 1 : 0.5,
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: 3,
            background: `linear-gradient(90deg, transparent, ${p.color}, transparent)`,
            transform: hov ? "scaleX(1)" : "scaleX(0)",
            transition: "transform .6s cubic-bezier(0.23,1,0.32,1)",
            transformOrigin: "center",
            boxShadow: `0 0 20px ${p.color}`,
          }}
        />
      </div>

      <div style={{ padding: "26px 28px 30px" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            marginBottom: 10,
          }}
        >
          <div>
            <div
              style={{
                fontSize: 9,
                letterSpacing: "2.8px",
                textTransform: "uppercase",
                color: p.color,
                fontWeight: 800,
                marginBottom: 6,
                fontFamily: "'DM Mono',monospace",
              }}
            >
              {p.cat}
            </div>
            <h3
              style={{
                fontFamily: "'Syne',sans-serif",
                fontSize: 19,
                fontWeight: 700,
                color: "#f0ece4",
                marginBottom: 3,
              }}
            >
              {p.title}
            </h3>
            <p
              style={{
                fontSize: 12,
                color: p.color,
                fontFamily: "'DM Mono',monospace",
                fontWeight: 500,
              }}
            >
              {p.sub}
            </p>
          </div>
          <a
            href={p.live}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              width: 42,
              height: 42,
              borderRadius: "50%",
              border: `2px solid ${p.color}50`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "all .3s cubic-bezier(0.23,1,0.32,1)",
              flexShrink: 0,
              marginLeft: 14,
              background: hov ? p.color : "transparent",
              boxShadow: hov ? `0 0 20px ${p.color}` : "none",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "rotate(45deg) scale(1.1)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "none";
            }}
          >
            <ArrowUpRight size={16} color={hov ? "#05070c" : p.color} />
          </a>
        </div>

        <p
          style={{
            fontSize: 13,
            color: "rgba(240,236,228,.58)",
            lineHeight: 1.8,
            marginBottom: 18,
            marginTop: 12,
          }}
        >
          {p.desc}
        </p>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 6,
            marginBottom: 20,
          }}
        >
          {p.tags.slice(0, 5).map((t) => (
            <span
              key={t}
              style={{
                fontSize: 10,
                padding: "4px 11px",
                borderRadius: 100,
                background: `${p.color}12`,
                color: p.color,
                border: `1.5px solid ${p.color}35`,
                fontFamily: "'DM Mono',monospace",
                transition: "all .3s",
                fontWeight: 600,
              }}
              onMouseEnter={(e) => {
                e.target.style.background = `${p.color}25`;
              }}
              onMouseLeave={(e) => {
                e.target.style.background = `${p.color}12`;
              }}
            >
              {t}
            </span>
          ))}
          {p.tags.length > 5 && (
            <span
              style={{
                fontSize: 10,
                padding: "4px 11px",
                borderRadius: 100,
                background: "rgba(255,255,255,.04)",
                color: "rgba(240,236,228,.35)",
                fontFamily: "'DM Mono',monospace",
                fontWeight: 600,
              }}
            >
              +{p.tags.length - 5} more
            </span>
          )}
        </div>

        <div
          style={{
            display: "flex",
            gap: 12,
            borderTop: "1px solid rgba(255,255,255,.06)",
            paddingTop: 16,
            flexWrap: "wrap",
          }}
        >
          <a
            href={p.github}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              fontSize: 11,
              fontWeight: 700,
              color: "rgba(240,236,228,.45)",
              textDecoration: "none",
              fontFamily: "'DM Mono',monospace",
              transition: "all .3s cubic-bezier(0.23,1,0.32,1)",
              padding: "4px 8px",
              borderRadius: 6,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = "#f0ece4";
              e.currentTarget.style.background = "rgba(255,255,255,.03)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = "rgba(240,236,228,.45)";
              e.currentTarget.style.background = "transparent";
            }}
          >
            <Code2 size={13} /> Source
          </a>
          <a
            href={p.live}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              fontSize: 11,
              fontWeight: 700,
              color: p.color,
              textDecoration: "none",
              fontFamily: "'DM Mono',monospace",
              transition: "all .3s cubic-bezier(0.23,1,0.32,1)",
              padding: "4px 8px",
              borderRadius: 6,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = `${p.color}15`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
            }}
          >
            <Globe size={13} /> Live
          </a>
          {p.video && onViewVideo && (
            <button
              onClick={() => onViewVideo(p.video)}
              style={{
                padding: "4px 8px",
                borderRadius: 6,
                border: "1px solid rgba(255,255,255,.1)",
                background: "rgba(255,255,255,.02)",
                color: "rgba(240,236,228,.85)",
                fontFamily: "'DM Mono',monospace",
                fontSize: 11,
                fontWeight: 700,
                cursor: "pointer",
                transition: "all .3s cubic-bezier(0.23,1,0.32,1)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(0,198,167,.1)";
                e.currentTarget.style.borderColor = "#00c6a7";
                e.currentTarget.style.color = "#00c6a7";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "rgba(255,255,255,.02)";
                e.currentTarget.style.borderColor = "rgba(255,255,255,.1)";
                e.currentTarget.style.color = "rgba(240,236,228,.85)";
              }}
            >
              ▶ Demo
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export function SkillBar({ s, index }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setInView(true);
      },
      { threshold: 0.1 },
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  const { Icon } = s;
  return (
    <div
      ref={ref}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateX(0)" : "translateX(-24px)",
        transition: `opacity .7s ease ${index * 0.05}s, transform .7s cubic-bezier(0.23,1,0.32,1) ${index * 0.05}s`,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: 8,
          alignItems: "center",
        }}
      >
        <span
          style={{
            fontSize: 13,
            color: "#f0ece4",
            display: "flex",
            gap: 9,
            alignItems: "center",
          }}
        >
          <span
            style={{
              width: 28,
              height: 28,
              borderRadius: 8,
              background: "rgba(255,255,255,.04)",
              border: "1px solid rgba(255,255,255,.07)",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Icon size={13} color="rgba(240,236,228,.6)" />
          </span>
          {s.name}
          <span
            style={{
              fontSize: 9,
              padding: "2px 8px",
              borderRadius: 100,
              background: "rgba(255,255,255,.04)",
              color: "rgba(240,236,228,.28)",
              fontFamily: "'DM Mono',monospace",
              letterSpacing: 1,
              border: "1px solid rgba(255,255,255,.06)",
            }}
          >
            {s.cat}
          </span>
        </span>
        <span
          style={{
            fontSize: 11,
            color: "rgba(240,236,228,.28)",
            fontFamily: "'DM Mono',monospace",
          }}
        >
          {s.pct}%
        </span>
      </div>
      <div
        style={{
          height: 2,
          background: "rgba(255,255,255,.05)",
          borderRadius: 100,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            height: "100%",
            width: inView ? `${s.pct}%` : "0%",
            background: `linear-gradient(90deg,#00c6a7,#45aaf2)`,
            borderRadius: 100,
            transition: `width 1.5s cubic-bezier(0.23,1,0.32,1) ${index * 0.05 + 0.3}s`,
          }}
        />
      </div>
    </div>
  );
}

export default { SplitReveal, Reveal, MagBtn, ProjectCard, SkillBar };
