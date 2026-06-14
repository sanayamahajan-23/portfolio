import React, { useState, useEffect } from "react";
import { ChevronDown, ArrowUpRight, Mail, Linkedin } from "./Icons";
import { Reveal } from "./Helpers";
import Typewriter from "./Typewriter";

export default function Hero() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setTimeout(() => setMounted(true), 100);
  }, []);
  return (
    <section
      id="about"
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "0 6%",
        paddingTop: 96,
        position: "relative",
        zIndex: 2,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%,-50%)",
          fontFamily: "'Syne',sans-serif",
          fontWeight: 800,
          fontSize: "clamp(80px,18vw,240px)",
          color: "rgba(255,255,255,.018)",
          userSelect: "none",
          pointerEvents: "none",
          whiteSpace: "nowrap",
          letterSpacing: -10,
        }}
      >
        PORTFOLIO
      </div>

      <div style={{ maxWidth: 860, position: "relative", zIndex: 2 }}>
        <Reveal delay={0.08}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              background: "rgba(0,198,167,.07)",
              border: "1px solid rgba(0,198,167,.22)",
              borderRadius: 100,
              padding: "6px 18px",
              marginBottom: 36,
            }}
          >
            <span
              style={{
                width: 7,
                height: 7,
                borderRadius: "50%",
                background: "#00c6a7",
                display: "inline-block",
                animation: "pulseDot 1.6s ease-in-out infinite",
              }}
            />
            <span
              style={{
                fontSize: 11,
                color: "#00c6a7",
                fontWeight: 700,
                fontFamily: "'DM Mono',monospace",
                letterSpacing: "2px",
              }}
            >
              OPEN TO FREELANCE · SMVDU B.TECH CSE 2025
            </span>
          </div>
        </Reveal>

        <Reveal delay={0.16}>
          <h1
            style={{
              fontFamily: "'Syne',sans-serif",
              fontWeight: 800,
              lineHeight: 0.92,
              letterSpacing: -4,
              marginBottom: 20,
            }}
          >
            <div
              style={{ fontSize: "clamp(56px,9vw,110px)", overflow: "hidden" }}
            >
              <div
                style={{
                  transform: mounted ? "translateY(0)" : "translateY(100%)",
                  transition: "transform .9s cubic-bezier(0.23,1,0.32,1) .25s",
                  color: "#f0ece4",
                }}
              >
                Sanaya
              </div>
            </div>
            <div
              style={{ fontSize: "clamp(56px,9vw,110px)", overflow: "hidden" }}
            >
              <div
                style={{
                  transform: mounted ? "translateY(0)" : "translateY(100%)",
                  transition: "transform .9s cubic-bezier(0.23,1,0.32,1) .38s",
                  background:
                    "linear-gradient(135deg,#00c6a7 0%,#45aaf2 45%,#a55eea 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Mahajan
              </div>
            </div>
          </h1>
        </Reveal>

        <Reveal delay={0.24}>
          <div>
            <Typewriter />
          </div>
        </Reveal>

        <Reveal delay={0.3}>
          <p
            style={{
              fontSize: 15,
              lineHeight: 1.95,
              color: "rgba(240,236,228,.58)",
              maxWidth: 540,
              marginBottom: 40,
              background:
                "linear-gradient(135deg, rgba(0,198,167,.1), rgba(69,170,242,.05))",
              padding: "20px 24px",
              borderRadius: 16,
              border: "1px solid rgba(0,198,167,.15)",
              backdropFilter: "blur(8px)",
            }}
          >
            B.Tech CSE fresher (SMVDU, May 2025) building real client websites,
            immersive 3D experiences & full-stack apps. GSSoC open-source
            contributor. 9 projects live on Vercel.
          </p>
        </Reveal>

        <Reveal delay={0.38}>
          <div
            style={{
              display: "flex",
              gap: 12,
              flexWrap: "wrap",
              marginBottom: 64,
            }}
          >
            {[
              {
                label: "View Projects",
                href: "#projects",
                primary: true,
                Icon: ArrowUpRight,
              },
              { label: "Hire Me", href: "#contact", Icon: Mail },
              {
                label: "LinkedIn",
                href: "https://www.linkedin.com/in/sanaya-mahajan-38b421256/",
                Icon: Linkedin,
                ext: true,
              },
            ].map(({ label, href, primary, Icon, ext }) => (
              <a
                key={label}
                href={href}
                target={ext ? "_blank" : undefined}
                rel={ext ? "noopener noreferrer" : undefined}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "13px 28px",
                  borderRadius: 100,
                  textDecoration: "none",
                  fontSize: 12,
                  fontWeight: 700,
                  fontFamily: "'DM Mono',monospace",
                  letterSpacing: "1px",
                  transition: "all .35s cubic-bezier(0.23,1,0.32,1)",
                  ...(primary
                    ? {
                        background: "linear-gradient(135deg,#00c6a7,#45aaf2)",
                        color: "#05070c",
                      }
                    : {
                        background: "transparent",
                        border: "1px solid rgba(240,236,228,.14)",
                        color: "rgba(240,236,228,.75)",
                      }),
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget;
                  if (primary) {
                    el.style.transform = "translateY(-3px)";
                    el.style.boxShadow = "0 16px 48px rgba(0,198,167,.3)";
                  } else {
                    el.style.borderColor = "#00c6a7";
                    el.style.color = "#00c6a7";
                    el.style.transform = "translateY(-2px)";
                  }
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget;
                  el.style.transform = "none";
                  el.style.boxShadow = "none";
                  if (!primary) {
                    el.style.borderColor = "rgba(240,236,228,.14)";
                    el.style.color = "rgba(240,236,228,.75)";
                  }
                }}
              >
                {label} <Icon size={14} />
              </a>
            ))}
          </div>
        </Reveal>

        <div
          style={{
            display: "flex",
            gap: 48,
            flexWrap: "wrap",
            opacity: mounted ? 1 : 0,
            transition: "opacity .8s ease .9s",
          }}
        >
          {[
            ["9", "Projects on Vercel"],
            ["5+", "Client Websites"],
            ["1", "Live Domain"],
            ["GSSoC", "Open Source"],
          ].map(([v, l], i) => (
            <div
              key={i}
              style={{
                transform: mounted ? "translateY(0)" : "translateY(20px)",
                transition: `transform .7s cubic-bezier(0.23,1,0.32,1) ${0.9 + i * 0.08}s`,
              }}
            >
              <div
                style={{
                  fontSize: 28,
                  fontWeight: 800,
                  fontFamily: "'Syne',sans-serif",
                  background: "linear-gradient(135deg,#00c6a7,#45aaf2)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  lineHeight: 1,
                }}
              >
                {v}
              </div>
              <div
                style={{
                  fontSize: 10,
                  color: "rgba(240,236,228,.3)",
                  fontFamily: "'DM Mono',monospace",
                  letterSpacing: "1.5px",
                  textTransform: "uppercase",
                  marginTop: 4,
                }}
              >
                {l}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 36,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 8,
          opacity: 0.4,
          animation: "bounce 2.4s ease-in-out infinite",
        }}
      >
        <div
          style={{
            fontSize: 10,
            fontFamily: "'DM Mono',monospace",
            color: "#f0ece4",
            letterSpacing: "2px",
          }}
        >
          SCROLL
        </div>
        <ChevronDown size={16} color="#f0ece4" />
      </div>
    </section>
  );
}
