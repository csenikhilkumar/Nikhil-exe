"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

export function AmbientGridCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const pointer = {
      x: width * 0.65,
      y: height * 0.42,
      targetX: width * 0.65,
      targetY: height * 0.42,
      active: false,
    };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handlePointerMove = (e: PointerEvent) => {
      pointer.targetX = e.clientX;
      pointer.targetY = e.clientY;
      pointer.active = true;
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    const spacing = 48;

    const renderFrame = () => {
      pointer.x += (pointer.targetX - pointer.x) * 0.08;
      pointer.y += (pointer.targetY - pointer.y) * 0.08;

      ctx.clearRect(0, 0, width, height);

      // Subtle controlled ambient illumination following cursor
      const radial = ctx.createRadialGradient(
        pointer.x,
        pointer.y,
        0,
        pointer.x,
        pointer.y,
        340
      );
      radial.addColorStop(0, "rgba(183, 247, 122, 0.075)");
      radial.addColorStop(0.45, "rgba(183, 247, 122, 0.025)");
      radial.addColorStop(1, "rgba(11, 13, 11, 0)");
      ctx.fillStyle = radial;
      ctx.fillRect(0, 0, width, height);

      // Reactive geometric intersection markers
      const cols = Math.ceil(width / spacing);
      const rows = Math.ceil(height / spacing);

      for (let c = 0; c <= cols; c++) {
        for (let r = 0; r <= rows; r++) {
          const gx = c * spacing;
          const gy = r * spacing;
          const dx = gx - pointer.x;
          const dy = gy - pointer.y;
          const dist = Math.hypot(dx, dy);

          if (dist < 210) {
            const strength = 1 - dist / 210;
            const size = 2 + strength * 3;
            ctx.strokeStyle = `rgba(183, 247, 122, ${0.12 + strength * 0.35})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(gx - size, gy);
            ctx.lineTo(gx + size, gy);
            ctx.moveTo(gx, gy - size);
            ctx.lineTo(gx, gy + size);
            ctx.stroke();
          } else {
            ctx.fillStyle = "rgba(42, 48, 42, 0.48)";
            ctx.fillRect(gx - 0.5, gy - 0.5, 1, 1);
          }
        }
      }

      if (!prefersReducedMotion) {
        animationFrameId = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, [prefersReducedMotion]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div className="bg-fine-grid absolute inset-0 opacity-60" />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      <div className="bg-noise-overlay absolute inset-0" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0B0D0B]/70" />
    </div>
  );
}
