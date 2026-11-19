"use client";

import React, { useEffect, useRef, useState } from "react";

export function MagicCursor() {
  const ballRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    // Only enable on desktop with mouse pointer
    const isTouchOrSmall =
      window.matchMedia("(max-width: 991.98px), (hover: none), (pointer: coarse)")
        .matches;

    if (isTouchOrSmall) {
      setEnabled(false);
      return;
    }

    setEnabled(true);

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let currentX = mouseX;
    let currentY = mouseY;
    let isHovering = false;
    let animationFrameId: number;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "A" ||
          target.tagName === "BUTTON" ||
          target.closest("a") ||
          target.closest("button") ||
          target.classList.contains("at-btn") ||
          target.classList.contains("card-home-12-project") ||
          target.classList.contains("card-home-12-service"))
      ) {
        isHovering = true;
      } else {
        isHovering = false;
      }
    };

    const render = () => {
      // Lerp position for smooth following
      currentX += (mouseX - currentX) * 0.2;
      currentY += (mouseY - currentY) * 0.2;

      if (ballRef.current) {
        const scale = isHovering ? 2.2 : 1;
        const opacity = isHovering ? 0.7 : 1;
        ballRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%) scale(${scale})`;
        ballRef.current.style.opacity = `${opacity}`;
      }

      animationFrameId = requestAnimationFrame(render);
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseover", onMouseOver);
    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseover", onMouseOver);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      id="magic-cursor"
      className="cursor-black-bg"
      style={{ pointerEvents: "none" }}
    >
      <div
        id="ball"
        ref={ballRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: 14,
          height: 14,
          borderRadius: "50%",
          pointerEvents: "none",
          zIndex: 999999,
          transition: "transform 0.05s ease-out, opacity 0.2s ease, width 0.2s ease, height 0.2s ease",
          willChange: "transform",
        }}
      />
    </div>
  );
}
