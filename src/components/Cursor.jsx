import React, { useEffect, useRef } from "react";

export default function Cursor() {
  const dot = useRef(null);
  const ring = useRef(null);
  const pos = useRef({ x: -200, y: -200 });
  const smooth = useRef({ x: -200, y: -200 });
  const raf = useRef(null);
  const colorIdx = useRef(0);
  const COLORS = [
    "#00c6a7",
    "#45aaf2",
    "#a55eea",
    "#fc5c65",
    "#f7b731",
    "#26de81",
  ];
  const lastSwitch = useRef(0);
  const isHovering = useRef(false);

  useEffect(() => {
    const lerp = (a, b, t) => a + (b - a) * t;
    const tick = () => {
      const now = Date.now();
      if (now - lastSwitch.current > 2200) {
        lastSwitch.current = now;
        colorIdx.current = (colorIdx.current + 1) % COLORS.length;
        const c = COLORS[colorIdx.current];
        if (dot.current) {
          dot.current.style.background = c;
          dot.current.style.boxShadow = `0 0 12px ${c}99`;
        }
        if (ring.current) ring.current.style.borderColor = c;
      }
      smooth.current.x = lerp(smooth.current.x, pos.current.x, 0.11);
      smooth.current.y = lerp(smooth.current.y, pos.current.y, 0.11);
      if (dot.current) {
        dot.current.style.left = pos.current.x + "px";
        dot.current.style.top = pos.current.y + "px";
      }
      if (ring.current) {
        ring.current.style.left = smooth.current.x + "px";
        ring.current.style.top = smooth.current.y + "px";
      }
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);

    const onMove = (e) => {
      pos.current = { x: e.clientX, y: e.clientY };
    };
    const onEnter = (e) => {
      isHovering.current = true;
      if (ring.current) {
        ring.current.style.width = "56px";
        ring.current.style.height = "56px";
        ring.current.style.opacity = "0.5";
      }
      if (dot.current) {
        dot.current.style.transform = "translate(-50%,-50%) scale(0)";
      }
    };
    const onLeave = () => {
      isHovering.current = false;
      if (ring.current) {
        ring.current.style.width = "28px";
        ring.current.style.height = "28px";
        ring.current.style.opacity = "1";
      }
      if (dot.current) {
        dot.current.style.transform = "translate(-50%,-50%) scale(1)";
      }
    };

    window.addEventListener("mousemove", onMove);
    document.querySelectorAll("a,button,[data-hover]").forEach((el) => {
      el.addEventListener("mouseenter", onEnter);
      el.addEventListener("mouseleave", onLeave);
    });
    return () => {
      cancelAnimationFrame(raf.current);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <>
      <div
        ref={dot}
        style={{
          position: "fixed",
          zIndex: 99999,
          pointerEvents: "none",
          width: 8,
          height: 8,
          borderRadius: "50%",
          background: "#00c6a7",
          transform: "translate(-50%,-50%)",
          boxShadow: "0 0 12px #00c6a799",
          transition: "transform .3s, background 1.2s, box-shadow 1.2s",
          willChange: "left,top",
        }}
      />
      <div
        ref={ring}
        style={{
          position: "fixed",
          zIndex: 99998,
          pointerEvents: "none",
          width: 28,
          height: 28,
          borderRadius: "50%",
          border: "1.5px solid #00c6a7",
          transform: "translate(-50%,-50%)",
          transition:
            "width .35s cubic-bezier(0.23,1,0.32,1), height .35s cubic-bezier(0.23,1,0.32,1), border-color 1.2s, opacity .35s",
          willChange: "left,top",
        }}
      />
    </>
  );
}
