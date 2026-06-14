import React, { useEffect } from "react";
import CursorComp from "./components/Cursor";
import GrainComp from "./components/Grain";
import BackgroundComp from "./components/Background";
import NavComp from "./components/Nav";
import HeroSection from "./components/Hero";
import ProjectsSection from "./components/Projects";
import SkillsSection from "./components/Skills";
import ContactSection from "./components/Contact";

export default function App() {
  useEffect(() => {
    const s = document.createElement("style");
    s.innerHTML = `
      @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500;600&family=DM+Mono:wght@400;500;600&display=swap');
      *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
      html{scroll-behavior:smooth;scroll-snap-type:y mandatory}
      body{cursor:none!important;background:#05070c;overflow-x:hidden;min-height:100%}
      section{scroll-snap-align:start;scroll-margin-top:102px}
      a,button{cursor:none!important}
      ::selection{background:rgba(0,198,167,.2);color:#f0ece4}
      ::-webkit-scrollbar{width:2px}
      ::-webkit-scrollbar-track{background:#05070c}
      ::-webkit-scrollbar-thumb{background:linear-gradient(#00c6a7,#45aaf2);border-radius:2px}
    `;
    document.head.appendChild(s);
    document.title = "Sanaya Mahajan | Frontend Developer";
    return () => document.head.removeChild(s);
  }, []);

  return (
    <div
      style={{
        background: "#05070c",
        minHeight: "100vh",
        color: "#f0ece4",
        fontFamily: "'DM Sans',sans-serif",
        overflowX: "hidden",
        position: "relative",
        scrollSnapType: "y mandatory",
      }}
    >
      <GrainComp />
      <CursorComp />
      <BackgroundComp />
      <NavComp />
      <HeroSection />
      <ProjectsSection />
      <SkillsSection />
      <ContactSection />
      <footer
        style={{
          borderTop: "1px solid rgba(255,255,255,.04)",
          padding: "28px 6%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          position: "relative",
          zIndex: 2,
          fontFamily: "'DM Mono',monospace",
          fontSize: 10,
          color: "rgba(240,236,228,.18)",
          letterSpacing: "1px",
        }}
      >
        <span>© 2025 SANAYA MAHAJAN</span>
        <span>9 PROJECTS · ALL LIVE ON VERCEL</span>
      </footer>
    </div>
  );
}
