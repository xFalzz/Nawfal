"use client";

import React, { useEffect, useRef } from "react";

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

const PHI = (1 + Math.sqrt(5)) / 2;

function normalize(v: Vec3): Vec3 {
  const len = Math.hypot(v.x, v.y, v.z) || 1;
  return { x: v.x / len, y: v.y / len, z: v.z / len };
}

// Regular icosahedron vertices & edges
const ICO_VERTS: Vec3[] = [
  [-1, PHI, 0],
  [1, PHI, 0],
  [-1, -PHI, 0],
  [1, -PHI, 0],
  [0, -1, PHI],
  [0, 1, PHI],
  [0, -1, -PHI],
  [0, 1, -PHI],
  [PHI, 0, -1],
  [PHI, 0, 1],
  [-PHI, 0, -1],
  [-PHI, 0, 1],
].map(([x, y, z]) => normalize({ x, y, z }));

const ICO_EDGES: [number, number][] = [];
for (let i = 0; i < ICO_VERTS.length; i++) {
  for (let j = i + 1; j < ICO_VERTS.length; j++) {
    const d = Math.hypot(
      ICO_VERTS[i].x - ICO_VERTS[j].x,
      ICO_VERTS[i].y - ICO_VERTS[j].y,
      ICO_VERTS[i].z - ICO_VERTS[j].z
    );
    if (d < 1.15) ICO_EDGES.push([i, j]);
  }
}

// Nested architectural inner cube
const CUBE_SCALE = 0.5;
const CUBE_VERTS: Vec3[] = [
  [-1, -1, -1],
  [1, -1, -1],
  [1, 1, -1],
  [-1, 1, -1],
  [-1, -1, 1],
  [1, -1, 1],
  [1, 1, 1],
  [-1, 1, 1],
].map(([x, y, z]) => ({
  x: x * CUBE_SCALE,
  y: y * CUBE_SCALE,
  z: z * CUBE_SCALE,
}));

const CUBE_EDGES: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [3, 0],
  [4, 5], [5, 6], [6, 7], [7, 4],
  [0, 4], [1, 5], [2, 6], [3, 7],
];

// Orbital meridian ring vertices
const RING_SEGMENTS = 48;
const RING_VERTS: Vec3[] = Array.from({ length: RING_SEGMENTS }, (_, i) => {
  const a = (i / RING_SEGMENTS) * Math.PI * 2;
  return { x: Math.cos(a) * 1.32, y: Math.sin(a) * 0.24, z: Math.sin(a) * 1.32 };
});

function rotatePoint(p: Vec3, rx: number, ry: number): Vec3 {
  const cosY = Math.cos(ry);
  const sinY = Math.sin(ry);
  const x1 = p.x * cosY - p.z * sinY;
  const z1 = p.x * sinY + p.z * cosY;

  const cosX = Math.cos(rx);
  const sinX = Math.sin(rx);
  const y2 = p.y * cosX - z1 * sinX;
  const z2 = p.y * sinX + z1 * cosX;

  return { x: x1, y: y2, z: z2 };
}

/**
 * Lightweight interactive 3D spatial geometry sculpture rendered on Retina HTML5 Canvas.
 * Reacts smoothly to pointer drag, subtle hover tilt, and page scroll depth.
 */
export function SpatialMonolith3D({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let dpr = 1;

    const state = {
      rotX: 0.42,
      rotY: 0.65,
      velX: 0,
      velY: 0,
      dragging: false,
      lastX: 0,
      lastY: 0,
      targetTiltX: 0,
      targetTiltY: 0,
      scrollBoost: 0,
      lastScrollY: window.scrollY,
    };

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    const onPointerDown = (e: PointerEvent) => {
      state.dragging = true;
      state.lastX = e.clientX;
      state.lastY = e.clientY;
      wrap.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = wrap.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
      state.targetTiltY = nx * 0.28;
      state.targetTiltX = -ny * 0.22;

      if (!state.dragging) return;
      const dx = e.clientX - state.lastX;
      const dy = e.clientY - state.lastY;
      state.lastX = e.clientX;
      state.lastY = e.clientY;
      state.velY = dx * 0.008;
      state.velX = dy * 0.008;
      state.rotY += state.velY;
      state.rotX += state.velX;
    };

    const onPointerUp = (e: PointerEvent) => {
      state.dragging = false;
      if (wrap.hasPointerCapture(e.pointerId)) {
        wrap.releasePointerCapture(e.pointerId);
      }
    };

    const onScroll = () => {
      const delta = window.scrollY - state.lastScrollY;
      state.lastScrollY = window.scrollY;
      state.scrollBoost = Math.max(-0.08, Math.min(0.08, delta * 0.0014));
    };

    wrap.addEventListener("pointerdown", onPointerDown);
    wrap.addEventListener("pointermove", onPointerMove);
    wrap.addEventListener("pointerup", onPointerUp);
    wrap.addEventListener("pointercancel", onPointerUp);
    window.addEventListener("scroll", onScroll, { passive: true });

    let rafId = 0;

    const project = (p: Vec3, radius: number, cx: number, cy: number) => {
      const fov = 3.4;
      const scale = fov / (fov - p.z);
      return {
        x: cx + p.x * radius * scale,
        y: cy + p.y * radius * scale,
        z: p.z,
        scale,
      };
    };

    const draw = () => {
      const isDark = document.documentElement.classList.contains("dark");
      const strokeBase = isDark ? "226, 231, 238" : "28, 32, 38";
      const accentBase = isDark ? "148, 156, 168" : "100, 106, 115";

      ctx.clearRect(0, 0, width, height);

      if (!reducedMotion) {
        if (!state.dragging) {
          state.rotY += 0.0038 + state.velY + state.scrollBoost;
          state.rotX += 0.0014 + state.velX;
          state.velX *= 0.93;
          state.velY *= 0.93;
        }
        state.scrollBoost *= 0.9;
      }

      const cx = width / 2;
      const cy = height / 2;
      const radius = Math.min(width, height) * 0.31;

      const rx = state.rotX + state.targetTiltX * 0.35;
      const ry = state.rotY + state.targetTiltY * 0.35;

      // Soft ambient depth glow
      const glow = ctx.createRadialGradient(cx, cy, radius * 0.1, cx, cy, radius * 1.6);
      glow.addColorStop(0, `rgba(${strokeBase}, ${isDark ? 0.07 : 0.05})`);
      glow.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      // 1. Orbital ring
      const ringProjected = RING_VERTS.map((v) =>
        project(rotatePoint(v, rx * 0.65 + 0.35, -ry * 0.75), radius, cx, cy)
      );
      ctx.beginPath();
      for (let i = 0; i < ringProjected.length; i++) {
        const pt = ringProjected[i];
        if (i === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      }
      ctx.closePath();
      ctx.strokeStyle = `rgba(${accentBase}, 0.28)`;
      ctx.lineWidth = 1;
      ctx.stroke();

      // 2. Outer icosahedron wireframe with depth-sorted alpha
      const icoProjected = ICO_VERTS.map((v) =>
        project(rotatePoint(v, rx, ry), radius, cx, cy)
      );
      for (const [a, b] of ICO_EDGES) {
        const p1 = icoProjected[a];
        const p2 = icoProjected[b];
        const depth = (p1.z + p2.z) * 0.5;
        const alpha = Math.max(0.14, Math.min(0.68, 0.38 + depth * 0.28));
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.strokeStyle = `rgba(${strokeBase}, ${alpha})`;
        ctx.lineWidth = depth > 0.15 ? 1.35 : 0.9;
        ctx.stroke();
      }

      // Outer nodes
      for (const pt of icoProjected) {
        const alpha = Math.max(0.2, Math.min(0.9, 0.45 + pt.z * 0.35));
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.z > 0 ? 2.4 : 1.6, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${strokeBase}, ${alpha})`;
        ctx.fill();
      }

      // 3. Inner counter-rotating architectural monolith cube
      const cubeProjected = CUBE_VERTS.map((v) =>
        project(rotatePoint(v, -rx * 1.25, -ry * 1.15), radius, cx, cy)
      );
      for (const [a, b] of CUBE_EDGES) {
        const p1 = cubeProjected[a];
        const p2 = cubeProjected[b];
        const depth = (p1.z + p2.z) * 0.5;
        const alpha = Math.max(0.18, Math.min(0.75, 0.45 + depth * 0.3));
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.strokeStyle = `rgba(${strokeBase}, ${alpha})`;
        ctx.lineWidth = 1.1;
        ctx.stroke();
      }

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      ro.disconnect();
      wrap.removeEventListener("pointerdown", onPointerDown);
      wrap.removeEventListener("pointermove", onPointerMove);
      wrap.removeEventListener("pointerup", onPointerUp);
      wrap.removeEventListener("pointercancel", onPointerUp);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      role="img"
      aria-label="Interactive 3D monochrome geometric sculpture. Drag to rotate."
      className={`relative aspect-square w-full cursor-grab select-none touch-none active:cursor-grabbing ${className}`}
    >
      <canvas ref={canvasRef} className="h-full w-full" />
      <span className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-border/80 bg-card/80 px-3 py-1 font-mono text-[10px] tracking-wide text-muted-foreground backdrop-blur-sm">
        Drag to orbit 3D
      </span>
    </div>
  );
}
