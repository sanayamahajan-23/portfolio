import React, { useState, useRef, useEffect } from "react";
import { Send } from "./Icons";

export default function Typewriter() {
  const [text, setText] = useState("");
  const [blink, setBlink] = useState(true);
  const phrases = [
    "Frontend Developer.",
    "React Specialist.",
    "3D Web Builder.",
    "Open Source Contributor.",
    "Available for Freelance.",
  ];
  const pR = useRef(0),
    cR = useRef(0),
    dR = useRef(false);
  useEffect(() => {
    const t = setInterval(() => {
      const p = phrases[pR.current];
      if (!dR.current) {
        if (cR.current < p.length) setText(p.slice(0, ++cR.current));
        else
          setTimeout(() => {
            dR.current = true;
          }, 1600);
      } else {
        if (cR.current > 0) setText(p.slice(0, --cR.current));
        else {
          dR.current = false;
          pR.current = (pR.current + 1) % phrases.length;
        }
      }
    }, 75);
    return () => clearInterval(t);
  }, []);
  useEffect(() => {
    const t = setInterval(() => setBlink((p) => !p), 520);
    return () => clearInterval(t);
  }, []);
  return (
    <div
      style={{
        fontSize: "clamp(15px,2vw,21px)",
        fontFamily: "'DM Mono',monospace",
        color: "rgba(240,236,228,.55)",
        minHeight: 32,
        marginBottom: 28,
      }}
    >
      {text}
      <span
        style={{
          opacity: blink ? 1 : 0,
          color: "#00c6a7",
          transition: "opacity .1s",
        }}
      >
        │
      </span>
    </div>
  );
}
