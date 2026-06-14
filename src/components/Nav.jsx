import React, { useState, useEffect } from "react";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [pct, setPct] = useState(0);
  const [activeSection, setActiveSection] = useState("about");

  useEffect(() => {
    const fn = () => {
      setScrolled(window.scrollY > 60);
      const max = document.body.scrollHeight - window.innerHeight;
      setPct(max > 0 ? (window.scrollY / max) * 100 : 0);

      // Track active section
      const sections = ["about", "projects", "skills", "contact"];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el && el.getBoundingClientRect().top <= 150) {
          setActiveSection(section);
        }
      }
    };
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const navLinks = [
    ["About", "#about"],
    ["Projects", "#projects"],
    ["Skills", "#skills"],
    ["Contact", "#contact"],
  ];

  return (
    <>
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          height: 3,
          background: "linear-gradient(90deg,#00c6a7,#45aaf2,#a55eea)",
          width: `${pct}%`,
          zIndex: 300,
          transition: "width .1s ease-out",
          boxShadow: "0 0 20px rgba(0,198,167,.3)",
        }}
      />
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 200,
          padding: "16px 5%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          background: scrolled
            ? "rgba(5,7,12,.92)"
            : "rgba(5,7,12,0.5)",
          backdropFilter: scrolled ? "blur(32px)" : "blur(8px)",
          borderBottom: scrolled
            ? "1px solid rgba(0,198,167,.15)"
            : "1px solid rgba(0,198,167,.05)",
          transition: "all .4s cubic-bezier(0.23,1,0.32,1)",
          boxShadow: scrolled ? "0 8px 32px rgba(0,0,0,.3)" : "none",
        }}
      >
        <a
          href="#"
          style={{
            fontFamily: "'Syne',sans-serif",
            fontWeight: 800,
            fontSize: 20,
            background: "linear-gradient(135deg,#00c6a7,#45aaf2)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            textDecoration: "none",
            transition: "transform .3s",
            cursor: "pointer",
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = "scale(1.08) rotate(-2deg)";
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = "none";
          }}
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          S·M
        </a>

        <div style={{ display: "flex", gap: 28, alignItems: "center" }}>
          <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
            {navLinks.map(([label, href]) => {
              const sectionId = href.slice(1);
              const isActive = activeSection === sectionId;
              return (
                <a
                  key={label}
                  href={href}
                  style={{
                    color: isActive
                      ? "#00c6a7"
                      : "rgba(240,236,228,.45)",
                    textDecoration: "none",
                    fontSize: 11,
                    fontFamily: "'DM Mono',monospace",
                    letterSpacing: isActive ? "2.5px" : "1.5px",
                    fontWeight: isActive ? 700 : 600,
                    textTransform: "uppercase",
                    transition: "all .3s cubic-bezier(0.23,1,0.32,1)",
                    position: "relative",
                    paddingBottom: 4,
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) {
                      e.target.style.color = "#00c6a7";
                      e.target.style.letterSpacing = "2.5px";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) {
                      e.target.style.color = "rgba(240,236,228,.45)";
                      e.target.style.letterSpacing = "1.5px";
                    }
                  }}
                >
                  {label}
                  {isActive && (
                    <div
                      style={{
                        position: "absolute",
                        bottom: 0,
                        left: 0,
                        right: 0,
                        height: 2,
                        background:
                          "linear-gradient(90deg,#00c6a7,transparent)",
                        borderRadius: 1,
                        animation:
                          "slideIn .4s cubic-bezier(0.23,1,0.32,1)",
                      }}
                    />
                  )}
                </a>
              );
            })}
          </div>

          <div
            style={{
              width: 1,
              height: 24,
              background:
                "linear-gradient(180deg,transparent,rgba(0,198,167,.3),transparent)",
            }}
          />

          <a
            href="https://github.com/sanayamahajan-23"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              padding: "8px 16px",
              borderRadius: 100,
              border: "1.5px solid rgba(0,198,167,.35)",
              color: "#00c6a7",
              fontSize: 11,
              fontWeight: 700,
              textDecoration: "none",
              fontFamily: "'DM Mono',monospace",
              transition: "all .3s cubic-bezier(0.23,1,0.32,1)",
              background: "rgba(0,198,167,.05)",
              position: "relative",
              overflow: "hidden",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#00c6a7";
              e.currentTarget.style.color = "#05070c";
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow =
                "0 12px 24px rgba(0,198,167,.25)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "rgba(0,198,167,.05)";
              e.currentTarget.style.color = "#00c6a7";
              e.currentTarget.style.transform = "none";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            <svg
              width="13"
              height="13"
              viewBox="0 0 16 16"
              fill="currentColor"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              style={{ display: "inline-block" }}
            >
              <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
            </svg>
            GITHUB
          </a>
        </div>
      </nav>

      <style>{`
        @keyframes slideIn {
          from { width: 0; opacity: 0; }
          to { width: 100%; opacity: 1; }
        }
      `}</style>
    </>
  );
}
