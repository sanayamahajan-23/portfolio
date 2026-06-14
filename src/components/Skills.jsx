import React from "react";
import { SKILLS } from "../data";
import { SkillBar, Reveal } from "./Helpers";

export default function Skills() {
  return (
    <section
      id="skills"
      style={{
        padding: "140px 6%",
        minHeight: "100vh",
        background:
          "linear-gradient(180deg, rgba(5,7,12,0.02), rgba(0,198,167,.015) 50%, rgba(5,7,12,0.01))",
        scrollSnapAlign: "start",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative elements */}
      <div
        style={{
          position: "absolute",
          top: "20%",
          right: "-15%",
          width: "400px",
          height: "400px",
          background:
            "radial-gradient(circle, rgba(0,198,167,.05) 0%, transparent 70%)",
          borderRadius: "50%",
          filter: "blur(70px)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          maxWidth: 920,
          margin: "0 auto",
          position: "relative",
          zIndex: 1,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 48,
            gap: 40,
            flexWrap: "wrap",
          }}
        >
          <div>
            <div
              style={{
                fontSize: 12,
                letterSpacing: 3,
                color: "#a55eea",
                fontFamily: "'DM Mono',monospace",
                fontWeight: 700,
              }}
            >
              TECH STACK
            </div>
            <h3
              style={{
                fontFamily: "'Syne',sans-serif",
                fontSize: 40,
                color: "#f0ece4",
                marginTop: 12,
                marginBottom: 12,
                lineHeight: 1.1,
              }}
            >
              Skills & Tools
            </h3>
            <p
              style={{
                color: "rgba(240,236,228,.52)",
                maxWidth: 640,
                lineHeight: 1.7,
              }}
            >
              From UI to maps & backend — tools and frameworks I use frequently
              to deliver professional solutions.
            </p>
          </div>
        </div>

        <Reveal delay={0.14}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr minmax(280px, 320px)",
              gap: 28,
              alignItems: "start",
            }}
          >
            <div>
              {SKILLS.map((s, i) => (
                <div key={s.name} style={{ marginBottom: 20 }}>
                  <SkillBar s={s} index={i} />
                </div>
              ))}
            </div>
            <div
              style={{
                position: "sticky",
                top: 140,
                borderRadius: 16,
                padding: 24,
                background:
                  "linear-gradient(135deg, rgba(0,198,167,.06), rgba(69,170,242,.03))",
                border: "1.5px solid rgba(0,198,167,.15)",
                backdropFilter: "blur(12px)",
              }}
            >
              <h4
                style={{
                  fontFamily: "'Syne',sans-serif",
                  marginBottom: 14,
                  color: "#f0ece4",
                  fontSize: 14,
                  fontWeight: 700,
                }}
              >
                Tools & Platforms
              </h4>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 12,
                }}
              >
                {SKILLS.slice(8).map((s) => (
                  <div
                    key={s.name}
                    style={{
                      fontSize: 12,
                      color: "rgba(240,236,228,.75)",
                      padding: "12px 14px",
                      borderRadius: 10,
                      background: "rgba(255,255,255,.04)",
                      border: "1px solid rgba(0,198,167,.1)",
                      fontFamily: "'DM Mono',monospace",
                      transition: "all .3s cubic-bezier(0.23,1,0.32,1)",
                      cursor: "default",
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.background = "rgba(0,198,167,.08)";
                      e.target.style.borderColor = "rgba(0,198,167,.3)";
                      e.target.style.transform = "translateY(-2px)";
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.background = "rgba(255,255,255,.04)";
                      e.target.style.borderColor = "rgba(0,198,167,.1)";
                      e.target.style.transform = "none";
                    }}
                  >
                    {s.name}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
