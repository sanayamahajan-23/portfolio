import React, { useState, useEffect } from "react";
import { PROJECTS, FILTER_TABS } from "../data";
import { ProjectCard, Reveal } from "./Helpers";

export default function Projects() {
  const [active, setActive] = useState("All");
  const [fading, setFading] = useState(false);
  const [activeVideo, setActiveVideo] = useState(null);

  const filtered =
    active === "All" ? PROJECTS : PROJECTS.filter((p) => p.cat === active);

  const switchTab = (tab) => {
    if (tab === active || fading) return;
    setFading(true);
    setTimeout(() => {
      setActive(tab);
      setFading(false);
    }, 260);
  };

  const openVideo = (url) => setActiveVideo(url);
  const closeVideo = () => setActiveVideo(null);

  useEffect(() => {
    if (!activeVideo) return;
    const onKey = (e) => {
      if (e.key === "Escape") closeVideo();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeVideo]);

  return (
    <section
      id="projects"
      style={{
        padding: "140px 6%",
        minHeight: "100vh",
        background:
          "linear-gradient(180deg, rgba(5,7,12,0), rgba(5,7,12,0.03), rgba(0,198,167,.02))",
        scrollSnapAlign: "start",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Animated background elements */}
      <div
        style={{
          position: "absolute",
          top: "10%",
          left: "-10%",
          width: "500px",
          height: "500px",
          background:
            "radial-gradient(circle, rgba(0,198,167,.06) 0%, transparent 70%)",
          borderRadius: "50%",
          filter: "blur(60px)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "10%",
          right: "-5%",
          width: "600px",
          height: "600px",
          background:
            "radial-gradient(circle, rgba(69,170,242,.04) 0%, transparent 70%)",
          borderRadius: "50%",
          filter: "blur(80px)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          position: "relative",
          zIndex: 1,
        }}
      >
        <Reveal delay={0.08}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              gap: 20,
              marginBottom: 48,
              flexWrap: "wrap",
            }}
          >
            <div>
              <div
                style={{
                  fontSize: 12,
                  letterSpacing: 3,
                  color: "#00c6a7",
                  fontFamily: "'DM Mono',monospace",
                  fontWeight: 700,
                }}
              >
                SELECTED WORK
              </div>
              <h2
                style={{
                  fontFamily: "'Syne',sans-serif",
                  fontSize: 42,
                  marginTop: 12,
                  marginBottom: 12,
                  color: "#f0ece4",
                  lineHeight: 1.05,
                }}
              >
                Projects & Case Studies
              </h2>
              <p
                style={{
                  color: "rgba(240,236,228,.52)",
                  maxWidth: 680,
                  lineHeight: 1.7,
                }}
              >
                A curated selection of client work and personal projects —
                full-stack builds, immersive 3D experiences and polished
                marketing sites delivered with precision and creativity.
              </p>
            </div>

            <div
              style={{
                display: "flex",
                gap: 8,
                alignItems: "center",
                flexWrap: "wrap",
              }}
            >
              {FILTER_TABS.map((t) => (
                <button
                  key={t}
                  onClick={() => switchTab(t)}
                  style={{
                    padding: "11px 20px",
                    borderRadius: 100,
                    border:
                      active === t
                        ? "1px solid rgba(0,198,167,.6)"
                        : "1px solid rgba(255,255,255,.08)",
                    background:
                      active === t
                        ? "linear-gradient(135deg, rgba(0,198,167,.2), rgba(69,170,242,.1))"
                        : "rgba(255,255,255,.02)",
                    color: active === t ? "#00c6a7" : "rgba(240,236,228,.65)",
                    fontWeight: 700,
                    fontFamily: "'DM Mono',monospace",
                    cursor: "pointer",
                    transition: "all .28s cubic-bezier(0.22,1,0.36,1)",
                    fontSize: 11,
                    letterSpacing: active === t ? "1px" : "0.5px",
                    position: "relative",
                    overflow: "hidden",
                  }}
                  onMouseEnter={(e) => {
                    if (active !== t) {
                      e.target.style.background = "rgba(255,255,255,.04)";
                      e.target.style.borderColor = "rgba(0,198,167,.3)";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (active !== t) {
                      e.target.style.background = "rgba(255,255,255,.02)";
                      e.target.style.borderColor = "rgba(255,255,255,.08)";
                    }
                  }}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.25}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))",
              gap: 24,
              opacity: fading ? 0 : 1,
              transform: fading ? "translateY(12px)" : "translateY(0)",
              transition: "opacity .35s, transform .35s",
            }}
          >
            {filtered.map((p, i) => (
              <ProjectCard key={p.id} p={p} index={i} onViewVideo={openVideo} />
            ))}
          </div>
        </Reveal>
      </div>

      {activeVideo && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(2,6,10,0.92)",
            backdropFilter: "blur(8px)",
            zIndex: 9999,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 24,
            animation: "fadeIn .3s ease",
          }}
          onClick={closeVideo}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "100%",
              maxWidth: 1000,
              borderRadius: 16,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                padding: 12,
                background: "rgba(5,7,12,.6)",
                backdropFilter: "blur(8px)",
              }}
            >
              <button
                onClick={closeVideo}
                style={{
                  padding: "10px 16px",
                  borderRadius: 10,
                  background: "rgba(0,198,167,.1)",
                  border: "1px solid rgba(0,198,167,.3)",
                  color: "#00c6a7",
                  cursor: "pointer",
                  fontFamily: "'DM Mono',monospace",
                  fontSize: 11,
                  fontWeight: 700,
                  transition: "all .3s",
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = "rgba(0,198,167,.2)";
                  e.target.style.transform = "scale(1.05)";
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = "rgba(0,198,167,.1)";
                  e.target.style.transform = "none";
                }}
              >
                Close (ESC)
              </button>
            </div>
            <video
              src={activeVideo}
              controls
              autoPlay
              style={{
                width: "100%",
                height: "auto",
                background: "#000",
                borderRadius: "0 0 16px 16px",
              }}
            />
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
    </section>
  );
}
