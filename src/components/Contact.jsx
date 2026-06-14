import React, { useState } from "react";
import { Reveal } from "./Helpers";

export default function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <section
      id="contact"
      style={{
        padding: "140px 6%",
        minHeight: "90vh",
        display: "flex",
        alignItems: "center",
        scrollSnapAlign: "start",
        background:
          "linear-gradient(180deg, rgba(5,7,12,0), rgba(0,198,167,.02))",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background decorative elements */}
      <div
        style={{
          position: "absolute",
          top: "-20%",
          left: "-10%",
          width: "500px",
          height: "500px",
          background:
            "radial-gradient(circle, rgba(165,94,234,.08) 0%, transparent 70%)",
          borderRadius: "50%",
          filter: "blur(70px)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          maxWidth: 900,
          margin: "0 auto",
          width: "100%",
          position: "relative",
          zIndex: 1,
        }}
      >
        <div
          style={{
            display: "flex",
            gap: 48,
            alignItems: "flex-start",
            flexWrap: "wrap",
          }}
        >
          <Reveal delay={0.12}>
            <div style={{ flex: 1, minWidth: 320 }}>
              <div
                style={{
                  fontSize: 12,
                  letterSpacing: 3,
                  color: "#a55eea",
                  fontFamily: "'DM Mono',monospace",
                  fontWeight: 700,
                }}
              >
                LET'S TALK
              </div>
              <h3
                style={{
                  fontFamily: "'Syne',sans-serif",
                  fontSize: 42,
                  color: "#f0ece4",
                  marginTop: 12,
                  marginBottom: 12,
                  lineHeight: 1.1,
                }}
              >
                Get in touch
              </h3>
              <p
                style={{
                  color: "rgba(240,236,228,.58)",
                  marginBottom: 28,
                  maxWidth: 500,
                  lineHeight: 1.8,
                }}
              >
                I'm available for freelance work and collaboration. Fill the
                form and I'll respond within 48 hours.
              </p>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <a
                  href="mailto:sanaya@example.com"
                  style={{
                    padding: "12px 18px",
                    borderRadius: 10,
                    background:
                      "linear-gradient(135deg, rgba(0,198,167,.1), rgba(69,170,242,.05))",
                    border: "1px solid rgba(0,198,167,.3)",
                    color: "#00c6a7",
                    textDecoration: "none",
                    fontFamily: "'DM Mono',monospace",
                    fontSize: 11,
                    fontWeight: 700,
                    transition: "all .3s cubic-bezier(0.23,1,0.32,1)",
                    display: "inline-block",
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.background = "rgba(0,198,167,.15)";
                    e.target.style.transform = "translateY(-2px)";
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background =
                      "linear-gradient(135deg, rgba(0,198,167,.1), rgba(69,170,242,.05))";
                    e.target.style.transform = "none";
                  }}
                >
                  ✉ Email
                </a>
                <a
                  href="https://www.linkedin.com/in/sanaya-mahajan-38b421256/"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    padding: "12px 18px",
                    borderRadius: 10,
                    background:
                      "linear-gradient(135deg, rgba(69,170,242,.1), rgba(165,94,234,.05))",
                    border: "1px solid rgba(69,170,242,.3)",
                    color: "#45aaf2",
                    textDecoration: "none",
                    fontFamily: "'DM Mono',monospace",
                    fontSize: 11,
                    fontWeight: 700,
                    transition: "all .3s cubic-bezier(0.23,1,0.32,1)",
                    display: "inline-block",
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.background = "rgba(69,170,242,.15)";
                    e.target.style.transform = "translateY(-2px)";
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background =
                      "linear-gradient(135deg, rgba(69,170,242,.1), rgba(165,94,234,.05))";
                    e.target.style.transform = "none";
                  }}
                >
                  in LinkedIn
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.18}>
            <div style={{ flexBasis: 420, flexGrow: 1, minWidth: 300 }}>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                  setTimeout(() => setSent(false), 3000);
                }}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 14,
                  background:
                    "linear-gradient(135deg, rgba(0,198,167,.06), rgba(69,170,242,.03))",
                  padding: 28,
                  borderRadius: 18,
                  border: "1.5px solid rgba(0,198,167,.2)",
                  boxShadow:
                    "0 30px 80px rgba(0,0,0,.2), inset 0 1px 1px rgba(255,255,255,.05)",
                  backdropFilter: "blur(12px)",
                }}
              >
                <input
                  required
                  placeholder="Your name"
                  name="name"
                  style={{
                    padding: "14px 16px",
                    borderRadius: 10,
                    border: "1.5px solid rgba(0,198,167,.15)",
                    background: "rgba(255,255,255,.02)",
                    color: "#f0ece4",
                    fontFamily: "'DM Sans',sans-serif",
                    fontSize: 14,
                    transition: "all .3s",
                    outline: "none",
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = "rgba(0,198,167,.4)";
                    e.target.style.background = "rgba(255,255,255,.04)";
                    e.target.style.boxShadow = "0 0 0 3px rgba(0,198,167,.1)";
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = "rgba(0,198,167,.15)";
                    e.target.style.background = "rgba(255,255,255,.02)";
                    e.target.style.boxShadow = "none";
                  }}
                />
                <input
                  required
                  placeholder="Your email"
                  name="email"
                  type="email"
                  style={{
                    padding: "14px 16px",
                    borderRadius: 10,
                    border: "1.5px solid rgba(0,198,167,.15)",
                    background: "rgba(255,255,255,.02)",
                    color: "#f0ece4",
                    fontFamily: "'DM Sans',sans-serif",
                    fontSize: 14,
                    transition: "all .3s",
                    outline: "none",
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = "rgba(0,198,167,.4)";
                    e.target.style.background = "rgba(255,255,255,.04)";
                    e.target.style.boxShadow = "0 0 0 3px rgba(0,198,167,.1)";
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = "rgba(0,198,167,.15)";
                    e.target.style.background = "rgba(255,255,255,.02)";
                    e.target.style.boxShadow = "none";
                  }}
                />
                <textarea
                  required
                  placeholder="Message"
                  name="message"
                  rows={6}
                  style={{
                    padding: "14px 16px",
                    borderRadius: 10,
                    border: "1.5px solid rgba(0,198,167,.15)",
                    background: "rgba(255,255,255,.02)",
                    color: "#f0ece4",
                    fontFamily: "'DM Sans',sans-serif",
                    fontSize: 14,
                    transition: "all .3s",
                    outline: "none",
                    resize: "none",
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = "rgba(0,198,167,.4)";
                    e.target.style.background = "rgba(255,255,255,.04)";
                    e.target.style.boxShadow = "0 0 0 3px rgba(0,198,167,.1)";
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = "rgba(0,198,167,.15)";
                    e.target.style.background = "rgba(255,255,255,.02)";
                    e.target.style.boxShadow = "none";
                  }}
                />
                <button
                  type="submit"
                  style={{
                    padding: "14px 24px",
                    borderRadius: 10,
                    border: "none",
                    background: "linear-gradient(135deg,#00c6a7,#45aaf2)",
                    color: "#05070c",
                    fontWeight: 800,
                    fontFamily: "'Syne',sans-serif",
                    cursor: "pointer",
                    transition: "all .3s cubic-bezier(0.23,1,0.32,1)",
                    fontSize: 13,
                    letterSpacing: "0.5px",
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.transform = "translateY(-3px)";
                    e.target.style.boxShadow =
                      "0 16px 48px rgba(0,198,167,.35)";
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = "none";
                    e.target.style.boxShadow = "none";
                  }}
                >
                  Send Message
                </button>
                {sent && (
                  <div
                    style={{
                      marginTop: 8,
                      color: "#00c6a7",
                      fontWeight: 700,
                      fontFamily: "'DM Mono',monospace",
                      fontSize: 12,
                      animation: "slideUp .4s cubic-bezier(0.23,1,0.32,1)",
                    }}
                  >
                    ✓ Message sent! I'll reply soon.
                  </div>
                )}
              </form>
            </div>
          </Reveal>
        </div>
      </div>

      <style>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}
