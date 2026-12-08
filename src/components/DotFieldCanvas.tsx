"use client";

import { useEffect, useRef } from "react";

interface Ripple {
  x: number;
  y: number;
  t: number;
  big: boolean;
}

export function DotFieldCanvas({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    const mouse = { x: -9999, y: -9999, active: false };
    let ripples: Ripple[] = [];

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      width = rect ? rect.width : window.innerWidth;
      height = rect ? rect.height : window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const getLocalPoint = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      return {
        x: clientX - rect.left,
        y: clientY - rect.top,
        inside:
          clientX >= rect.left - 80 &&
          clientX <= rect.right + 80 &&
          clientY >= rect.top - 80 &&
          clientY <= rect.bottom + 80,
      };
    };

    const onPointerMove = (e: PointerEvent) => {
      const pt = getLocalPoint(e.clientX, e.clientY);
      mouse.x = pt.x;
      mouse.y = pt.y;
      mouse.active = pt.inside;
    };

    const onPointerDown = (e: PointerEvent) => {
      if (prefersReducedMotion) return;
      const pt = getLocalPoint(e.clientX, e.clientY);
      if (!pt.inside) return;
      ripples.push({
        x: pt.x,
        y: pt.y,
        t: performance.now(),
        big: false,
      });
    };

    const onCustomRipple = (e: Event) => {
      if (prefersReducedMotion) return;
      const detail = (e as CustomEvent<{ clientX?: number; clientY?: number; big?: boolean }>).detail;
      const rect = canvas.getBoundingClientRect();
      const x = detail?.clientX !== undefined ? detail.clientX - rect.left : width * 0.5;
      const y = detail?.clientY !== undefined ? detail.clientY - rect.top : height * 0.45;
      ripples.push({
        x,
        y,
        t: performance.now(),
        big: Boolean(detail?.big ?? true),
      });
    };

    const onPointerLeave = () => {
      mouse.active = false;
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("dotfield:ripple", onCustomRipple);

    const spacing = 20;
    let phase = 0;

    const draw = () => {
      phase += 0.016;
      const now = performance.now();
      ripples = ripples.filter((r) => now - r.t < (r.big ? 2200 : 1600));

      ctx.clearRect(0, 0, width, height);

      // Subtle yellow radial glow around cursor
      if (mouse.active && !prefersReducedMotion) {
        const grad = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 200);
        grad.addColorStop(0, "rgba(255, 245, 0, 0.09)");
        grad.addColorStop(1, "rgba(255, 245, 0, 0)");
        ctx.fillStyle = grad;
        ctx.fillRect(mouse.x - 200, mouse.y - 200, 400, 400);
      }

      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const baseX = c * spacing + 10;
          const baseY = r * spacing + 10;

          let energy = prefersReducedMotion
            ? 0.06
            : (Math.sin(c * 0.32 + phase) * Math.cos(r * 0.32 - phase * 0.7) * 0.5 + 0.5) * 0.08;
          let ox = 0;
          let oy = 0;

          if (mouse.active && !prefersReducedMotion) {
            const dx = baseX - mouse.x;
            const dy = baseY - mouse.y;
            const d2 = dx * dx + dy * dy;
            energy += 0.45 * Math.exp(-d2 / 9000);
          }

          if (!prefersReducedMotion && ripples.length > 0) {
            for (const rp of ripples) {
              const dx = baseX - rp.x;
              const dy = baseY - rp.y;
              const dist = Math.hypot(dx, dy);
              const duration = rp.big ? 2200 : 1600;
              const speed = rp.big ? 0.78 : 0.58;
              const band = (dist - (now - rp.t) * speed) / 26;

              if (band > -3 && band < 3) {
                const wave = Math.exp(-band * band) * (1 - (now - rp.t) / duration);
                energy += 0.9 * wave;
                const invDist = 1 / (dist || 1);
                ox += dx * invDist * wave * 7;
                oy += dy * invDist * wave * 7;
              }
            }
          }

          const clamped = Math.min(1, energy);
          if (clamped > 0.14) {
            const alpha = Math.min(0.95, 0.2 + clamped * 0.75);
            const size = 1.4 + clamped * 1.4;
            ctx.fillStyle = `rgba(255, 245, 0, ${alpha.toFixed(3)})`;
            ctx.fillRect(baseX + ox - size / 2, baseY + oy - size / 2, size, size);
          } else {
            const alpha = 0.22 + clamped * 0.9;
            ctx.fillStyle = `rgba(125, 125, 140, ${alpha.toFixed(3)})`;
            ctx.fillRect(baseX + ox - 0.75, baseY + oy - 0.75, 1.5, 1.5);
          }
        }
      }

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("dotfield:ripple", onCustomRipple);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
