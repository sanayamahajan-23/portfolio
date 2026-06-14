import React from "react";

export default function Background() {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
        overflow: "hidden",
      }}
    >
      {[
        { c: "#00c6a7", s: 700, t: "-10%", l: "52%", dur: "20s", del: "0s" },
        { c: "#a55eea", s: 550, t: "60%", l: "-8%", dur: "25s", del: "5s" },
        { c: "#45aaf2", s: 460, t: "82%", l: "68%", dur: "18s", del: "10s" },
      ].map((o, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            borderRadius: "50%",
            width: o.s,
            height: o.s,
            top: o.t,
            left: o.l,
            background: `radial-gradient(circle, ${o.c}0d 0%, transparent 68%)`,
            animation: `orbFloat ${o.dur} ease-in-out infinite`,
            animationDelay: o.del,
          }}
        />
      ))}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `linear-gradient(rgba(0,198,167,0.018) 1px, transparent 1px), linear-gradient(90deg, rgba(0,198,167,0.018) 1px, transparent 1px)`,
          backgroundSize: "80px 80px",
        }}
      />
    </div>
  );
}
