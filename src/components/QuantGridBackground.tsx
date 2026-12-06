"use client";

import React, { useEffect, useRef } from "react";

interface LinePath {
  points: { x: number; y: number }[];
  progress: number; // 0 -> 1.6 (draws 0..1, fades out 0.7..1.6)
  speed: number;
  isUpStart: boolean;
  peakAlpha: number;
  lineWidth: number;
}

/**
 * Low-resolution, straight-segmented financial line graphs on crisp Apple white.
 * Maintains a calm ambient presence by default; cursor/touch subtly nudges it alive
 * without flooding or grabbing attention.
 */
export default function QuantGridBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let animationFrameId = 0;
    let isVisible = true;
    let width = 0;
    let height = 0;
    let isMobile = false;

    const paths: LinePath[] = [];
    let lastInteractionSpawn = 0;
    let lastAmbientSpawn = 0;
    let lastX = -9999;
    let lastY = -9999;
    const cursor = { x: -9999, y: -9999 };

    const handleResize = () => {
      const parent = canvas.parentElement;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent?.clientWidth || window.innerWidth;
      height = parent?.clientHeight || window.innerHeight;
      isMobile = width < 768;

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const spawnLinePath = (originX: number, originY: number) => {
      const maxPaths = isMobile ? 5 : 8;
      if (paths.length >= maxPaths) {
        paths.shift();
      }

      // Low resolution: 5–8 long, straight segments with immediate sharp pivots
      const totalSteps = isMobile ? 5 + Math.floor(Math.random() * 2) : 5 + Math.floor(Math.random() * 4);
      const stepX = isMobile ? 22 + Math.random() * 10 : 30 + Math.random() * 14;

      // 80% start going UP (-y on canvas), 20% start going DOWN (+y on canvas)
      const isUpStart = Math.random() < 0.8;

      let x = originX + (Math.random() - 0.5) * 20;
      let y = originY + (Math.random() - 0.5) * 20;

      const points: { x: number; y: number }[] = [{ x, y }];
      let prevDir = isUpStart ? -1 : 1;

      for (let i = 1; i <= totalSteps; i++) {
        let dir: number;
        let mag: number;

        if (i <= 2 && Math.random() < (i === 1 ? 1 : 0.65)) {
          // Initial directional launch (80% up / 20% down)
          dir = isUpStart ? -1 : 1;
          mag = isMobile ? 14 + Math.random() * 14 : 18 + Math.random() * 18;
        } else {
          // Immediate sharp direction changes for crisp straight-line chart pivots
          dir = Math.random() < 0.72 ? -prevDir : prevDir;
          mag = isMobile ? 12 + Math.random() * 18 : 16 + Math.random() * 24;
        }

        prevDir = dir;
        x += stepX + (Math.random() - 0.5) * 6;
        y += dir * mag;
        points.push({ x, y });
      }

      paths.push({
        points,
        progress: 0,
        speed: isMobile ? 0.011 + Math.random() * 0.004 : 0.012 + Math.random() * 0.004,
        isUpStart,
        peakAlpha: isUpStart ? 0.13 : 0.10,
        lineWidth: isMobile ? 1.1 : 1.2,
      });
    };

    const spawnFromClientCoords = (clientX: number, clientY: number, minDist: number, cooldownMs: number) => {
      if (prefersReducedMotion) return;

      const rect = canvas.getBoundingClientRect();
      if (
        clientY < rect.top ||
        clientY > rect.bottom ||
        clientX < rect.left ||
        clientX > rect.right
      ) {
        cursor.x = -9999;
        cursor.y = -9999;
        return;
      }

      const x = clientX - rect.left;
      const y = clientY - rect.top;
      cursor.x = x;
      cursor.y = y;

      const now = performance.now();
      if (now - lastInteractionSpawn < cooldownMs) return;

      const dx = x - lastX;
      const dy = y - lastY;
      if (dx * dx + dy * dy < minDist * minDist) return;

      lastInteractionSpawn = now;
      lastX = x;
      lastY = y;

      // Single subtle spawn near cursor, never a burst
      spawnLinePath(x, y);
    };

    const handleMouseMove = (e: MouseEvent) => {
      // Heavy throttle: feels subtly alive on movement without flooding
      spawnFromClientCoords(e.clientX, e.clientY, 72, 420);
    };

    const handleMouseLeave = () => {
      cursor.x = -9999;
      cursor.y = -9999;
    };

    const handleTouchStart = (e: TouchEvent) => {
      const touch = e.touches[0];
      if (!touch) return;
      spawnFromClientCoords(touch.clientX, touch.clientY, 0, 480);
    };

    const handleTouchMove = (e: TouchEvent) => {
      const touch = e.touches[0];
      if (!touch) return;
      spawnFromClientCoords(touch.clientX, touch.clientY, 64, 480);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isVisible = entry.isIntersecting;
        });
      },
      { threshold: 0.02 }
    );
    observer.observe(canvas);

    handleResize();

    // Seed calm default ambient graphs immediately so background has gentle baseline visibility
    const initialCount = isMobile ? 3 : 4;
    for (let k = 0; k < initialCount; k++) {
      spawnLinePath(
        width * (0.1 + k * 0.2),
        height * (0.3 + ((k % 2) * 0.34))
      );
      paths[paths.length - 1].progress = 0.35 + k * 0.14;
    }

    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: true });

    const render = (now: number) => {
      if (isVisible) {
        ctx.clearRect(0, 0, width, height);

        // Steady generic ambient cadence regardless of cursor
        const ambientInterval = isMobile ? 1150 : 1050;
        if (!prefersReducedMotion && now - lastAmbientSpawn > ambientInterval) {
          lastAmbientSpawn = now;
          const originX = width * (0.06 + Math.random() * 0.62);
          const originY = height * (0.22 + Math.random() * 0.56);
          spawnLinePath(originX, originY);
        }

        for (let i = paths.length - 1; i >= 0; i--) {
          const p = paths[i];
          if (!prefersReducedMotion) {
            p.progress += p.speed;
          }

          if (p.progress >= 1.6) {
            paths.splice(i, 1);
            continue;
          }

          const drawRatio = Math.min(p.progress, 1);
          let alpha = p.peakAlpha;
          if (p.progress < 0.18) {
            alpha = p.peakAlpha * (p.progress / 0.18);
          } else if (p.progress > 0.72) {
            alpha = p.peakAlpha * Math.max(0, 1 - (p.progress - 0.72) / 0.88);
          }

          // Subtle cursor proximity warmth so lines near cursor feel slightly more alive
          if (cursor.x > 0 && cursor.y > 0) {
            const mid = p.points[Math.floor(p.points.length / 2)];
            const dx = mid.x - cursor.x;
            const dy = mid.y - cursor.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 180) {
              alpha += (1 - dist / 180) * 0.07;
            }
          }

          if (alpha <= 0.002) continue;

          const exactIndex = drawRatio * (p.points.length - 1);
          const fullSegments = Math.floor(exactIndex);
          const frac = exactIndex - fullSegments;

          if (fullSegments < 1 && frac <= 0) continue;

          ctx.beginPath();
          ctx.moveTo(p.points[0].x, p.points[0].y);

          for (let j = 1; j <= fullSegments && j < p.points.length; j++) {
            ctx.lineTo(p.points[j].x, p.points[j].y);
          }

          let tipX = p.points[Math.min(fullSegments, p.points.length - 1)].x;
          let tipY = p.points[Math.min(fullSegments, p.points.length - 1)].y;

          if (fullSegments + 1 < p.points.length && frac > 0) {
            const pA = p.points[fullSegments];
            const pB = p.points[fullSegments + 1];
            tipX = pA.x + (pB.x - pA.x) * frac;
            tipY = pA.y + (pB.y - pA.y) * frac;
            ctx.lineTo(tipX, tipY);
          }

          ctx.strokeStyle = p.isUpStart
            ? `rgba(0, 113, 227, ${alpha.toFixed(3)})`
            : `rgba(110, 110, 115, ${alpha.toFixed(3)})`;
          ctx.lineWidth = p.lineWidth;
          ctx.lineCap = "butt";
          ctx.lineJoin = "miter";
          ctx.miterLimit = 4;
          ctx.stroke();

          // Tiny subtle endpoint while actively drawing
          if (p.progress <= 1.02) {
            ctx.beginPath();
            ctx.arc(tipX, tipY, 1.6, 0, Math.PI * 2);
            ctx.fillStyle = p.isUpStart
              ? `rgba(0, 113, 227, ${(alpha * 1.35).toFixed(3)})`
              : `rgba(110, 110, 115, ${(alpha * 1.35).toFixed(3)})`;
            ctx.fill();
          }
        }
      }

      if (!prefersReducedMotion) {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      observer.disconnect();
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchmove", handleTouchMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-0"
      aria-hidden="true"
    />
  );
}
