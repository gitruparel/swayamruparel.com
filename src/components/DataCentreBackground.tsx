"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";

interface HardwareLed {
  /** Normalized horizontal coordinate [0..1] on the source image */
  u: number;
  /** Normalized vertical coordinate [0..1] on the source image */
  v: number;
  radius: number;
  isPowerLed: boolean;
  intensity: number;
  targetIntensity: number;
  nextToggleAt: number;
}

/**
 * Low-key dark data centre hardware background with emphasised blacks,
 * subtle metallic highlights, and hardware-aligned blinking green LEDs on the left.
 */
export default function DataCentreBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imgRatioRef = useRef<number>(16 / 9);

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

    // LEDs aligned directly to the left-side chassis vents, 1U bezel, and drive bays of datacentre-bg.jpg
    const ledSpecs: Array<{ u: number; v: number; radius: number; isPowerLed: boolean }> = [
      // Top rack unit (left front mesh / panel seam)
      { u: 0.088, v: 0.165, radius: 1.9, isPowerLed: true },
      { u: 0.106, v: 0.172, radius: 1.6, isPowerLed: false },
      { u: 0.124, v: 0.179, radius: 1.6, isPowerLed: false },

      // Middle slim 1U chassis (left front grill following slight perspective slant)
      { u: 0.068, v: 0.352, radius: 1.9, isPowerLed: true },
      { u: 0.095, v: 0.365, radius: 1.6, isPowerLed: false },
      { u: 0.122, v: 0.378, radius: 1.6, isPowerLed: false },
      { u: 0.150, v: 0.392, radius: 1.6, isPowerLed: false },

      // Bottom storage chassis upper perforated intake strip (angled perspective)
      { u: 0.062, v: 0.510, radius: 1.8, isPowerLed: true },
      { u: 0.092, v: 0.522, radius: 1.5, isPowerLed: false },
      { u: 0.122, v: 0.534, radius: 1.5, isPowerLed: false },

      // Bottom storage chassis: 3 stacked hot-swap drive bays on the left
      { u: 0.186, v: 0.658, radius: 1.8, isPowerLed: false },
      { u: 0.204, v: 0.666, radius: 1.5, isPowerLed: false },
      { u: 0.188, v: 0.778, radius: 1.8, isPowerLed: false },
      { u: 0.206, v: 0.786, radius: 1.5, isPowerLed: false },
      { u: 0.190, v: 0.892, radius: 1.8, isPowerLed: false },
      { u: 0.208, v: 0.900, radius: 1.5, isPowerLed: false },
    ];

    const leds: HardwareLed[] = ledSpecs.map((spec) => ({
      ...spec,
      intensity: spec.isPowerLed ? 0.78 : Math.random() * 0.3,
      targetIntensity: spec.isPowerLed ? 0.78 : Math.random() > 0.55 ? 0.88 : 0.06,
      nextToggleAt: performance.now() + Math.random() * 900,
    }));

    const handleResize = () => {
      const parent = canvas.parentElement;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent?.clientWidth || window.innerWidth;
      height = parent?.clientHeight || window.innerHeight;

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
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
    window.addEventListener("resize", handleResize);

    const render = (now: number) => {
      if (isVisible && width > 0 && height > 0) {
        ctx.clearRect(0, 0, width, height);

        // Compute exact object-cover transform matching responsive object-position
        const containerRatio = width / height;
        const imgRatio = imgRatioRef.current;
        const isMobile = width < 768;
        const posX = isMobile ? 0.14 : 0.5;
        const posY = 0.5;

        let drawW = width;
        let drawH = height;
        let offsetX = 0;
        let offsetY = 0;

        if (containerRatio > imgRatio) {
          drawW = width;
          drawH = width / imgRatio;
          offsetY = (height - drawH) * posY;
        } else {
          drawH = height;
          drawW = height * imgRatio;
          offsetX = (width - drawW) * posX;
        }

        for (const led of leds) {
          if (!prefersReducedMotion && now >= led.nextToggleAt) {
            if (led.isPowerLed) {
              led.targetIntensity = Math.random() < 0.88 ? 0.72 + Math.random() * 0.2 : 0.32;
              led.nextToggleAt = now + 800 + Math.random() * 2000;
            } else {
              const burst = Math.random() < 0.45;
              led.targetIntensity = burst ? 0.68 + Math.random() * 0.32 : 0.04 + Math.random() * 0.1;
              led.nextToggleAt = now + (burst ? 65 + Math.random() * 190 : 140 + Math.random() * 900);
            }
          }

          led.intensity += (led.targetIntensity - led.intensity) * 0.28;

          const x = offsetX + led.u * drawW;
          const y = offsetY + led.v * drawH;

          // Skip LEDs outside visible crop
          if (x < -20 || x > width + 20 || y < -20 || y > height + 20) {
            continue;
          }

          const alpha = led.intensity;

          if (alpha > 0.04) {
            const glowRadius = led.radius * (5.2 + alpha * 4.2);
            const glow = ctx.createRadialGradient(x, y, 0, x, y, glowRadius);
            glow.addColorStop(0, `rgba(74, 222, 128, ${(alpha * 0.52).toFixed(3)})`);
            glow.addColorStop(0.35, `rgba(34, 197, 94, ${(alpha * 0.2).toFixed(3)})`);
            glow.addColorStop(1, "rgba(34, 197, 94, 0)");

            ctx.fillStyle = glow;
            ctx.beginPath();
            ctx.arc(x, y, glowRadius, 0, Math.PI * 2);
            ctx.fill();
          }

          ctx.beginPath();
          ctx.arc(x, y, led.radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(74, 222, 128, ${Math.max(0.08, alpha).toFixed(3)})`;
          ctx.fill();

          if (alpha > 0.55) {
            ctx.beginPath();
            ctx.arc(x, y, led.radius * 0.45, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(220, 252, 231, ${((alpha - 0.5) * 1.6).toFixed(3)})`;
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
    };
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden" aria-hidden="true">
      {/* Zoomed-in matte-black stacked PCs / server rack with deep blacks & visible metallic highlights */}
      <Image
        src="/images/datacentre-bg.jpg"
        alt="Stacked matte-black server rack hardware"
        fill
        priority
        sizes="100vw"
        onLoad={(e) => {
          const img = e.currentTarget;
          if (img.naturalWidth && img.naturalHeight) {
            imgRatioRef.current = img.naturalWidth / img.naturalHeight;
          }
        }}
        className="object-cover object-[14%_center] md:object-center brightness-[0.85] contrast-[1.22] saturate-[0.7]"
      />

      {/* Subtle top/bottom edge feathering & light center readability scrim without hiding hardware highlights */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-transparent to-black/75" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_58%_52%_at_50%_50%,rgba(0,0,0,0.42),rgba(0,0,0,0.08)_75%,transparent_100%)]" />

      {/* Randomly blinking green hardware LEDs aligned to the left-side chassis & drive bays */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
}
