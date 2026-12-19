"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Brain,
  ChevronDown,
  Play,
  Pause,
  Disc3,
  Globe2,
  GitBranch,
  GitCommit,
  Layers,
  Radio,
  Server,
  Activity,
  Zap,
  Mic,
  RotateCw,
  FolderGit2,
  CheckCircle2,
} from "lucide-react";

// ============================================================================
// 1. AI Reasoning & Thinking Process Accordion
// ============================================================================
export function AIReasoningAccordion() {
  const [isOpen, setIsOpen] = useState(true);
  const [elapsed, setElapsed] = useState(1.8);

  return (
    <div className="flex w-full max-w-[320px] flex-col overflow-hidden rounded-xl border border-neutral-800 bg-neutral-950 p-3.5 font-mono text-[11px] text-white shadow-xl">
      {/* Reasoning Trigger Header */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between rounded-lg bg-neutral-900/80 px-2.5 py-1.5 transition-colors hover:bg-neutral-800/80 border border-neutral-800"
      >
        <div className="flex items-center gap-2">
          <div className="relative flex h-3 w-3 items-center justify-center">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet-400 opacity-60"></span>
            <Brain className="relative h-3 w-3 text-violet-400" />
          </div>
          <span className="font-semibold text-neutral-200">Reasoning Process</span>
          <span className="rounded bg-neutral-800 px-1.5 py-0.5 text-[9px] text-neutral-400">
            {elapsed}s
          </span>
        </div>
        <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.2 }}>
          <ChevronDown className="h-3.5 w-3.5 text-neutral-400" />
        </motion.div>
      </button>

      {/* Collapsible Chain of Thought */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="mt-2.5 flex flex-col gap-1.5 border-l-2 border-violet-500/40 pl-3 text-[10px] text-neutral-400">
              <p className="leading-relaxed">
                1. Parsing semantic prompt intent & extracting constraint tokens...
              </p>
              <p className="leading-relaxed text-neutral-300">
                2. Comparing vector embeddings in 1,536-dimensional space (cosine sim: 0.942)...
              </p>
              <p className="leading-relaxed text-emerald-400 font-medium">
                3. Synthesizing deterministic code output with zero hallucinations.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Synthesized Response Box */}
      <div className="mt-3 rounded-lg border border-neutral-800/60 bg-neutral-900/40 p-2.5 text-[10px] text-neutral-300">
        <div className="flex items-center justify-between gap-1.5 text-neutral-200 font-bold mb-1">
          <span className="flex items-center gap-1.5">
            <CheckCircle2 aria-hidden="true" className="h-3 w-3" /> Answer Generated
          </span>
          <span className="text-[8px] uppercase text-neutral-500">Demo sample</span>
        </div>
        Sample telemetry: 14,200 req/s simulated throughput with 99.98% mock cache hit ratio.
      </div>
    </div>
  );
}

// ============================================================================
// 2. Interactive Voice Orb Visualizer
// ============================================================================
export function VoiceOrbVisualizer() {
  const [isSpeaking, setIsSpeaking] = useState(true);

  return (
    <div className="flex w-full max-w-[320px] flex-col items-center justify-between gap-3 rounded-xl border border-neutral-800 bg-neutral-950 p-4 font-mono text-[11px] text-white">
      <div className="flex w-full items-center justify-between border-b border-neutral-800/80 pb-2">
        <span className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-neutral-300">
          <Radio aria-hidden="true" className="h-3.5 w-3.5 text-neutral-300" /> Audio Visualizer
        </span>
        <span className="rounded bg-neutral-900 border border-neutral-800 px-2 py-0.5 text-[9px] font-semibold text-neutral-200">
          {isSpeaking ? "LISTENING" : "STANDBY"}
        </span>
      </div>

      {/* Multi-layered Monochrome Orb */}
      <button
        type="button"
        aria-pressed={isSpeaking}
        aria-label={isSpeaking ? "Pause audio visualizer" : "Start audio visualizer"}
        onClick={() => setIsSpeaking(!isSpeaking)}
        className="relative flex h-24 w-24 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        {/* Layer 1: Outer Monochrome Ring */}
        <motion.div
          animate={{
            scale: isSpeaking ? [1, 1.18, 1] : 1,
            rotate: isSpeaking ? 360 : 0,
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 rounded-full bg-gradient-to-tr from-white/25 via-neutral-500/20 to-neutral-800/30 blur-sm"
        />

        {/* Layer 2: Middle Kinetic Ring */}
        <motion.div
          animate={{
            scale: isSpeaking ? [1.08, 0.96, 1.08] : 1,
            rotate: isSpeaking ? -360 : 0,
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-2 rounded-full bg-gradient-to-bl from-white/50 via-neutral-400/40 to-neutral-700/50 opacity-80"
        />

        {/* Layer 3: Center Core Bubble */}
        <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full bg-neutral-950 border border-white/25">
          <Mic aria-hidden="true" className={`h-6 w-6 transition-colors ${isSpeaking ? "text-white" : "text-neutral-500"}`} />
        </div>
      </button>

      <p className="text-[10px] text-neutral-400">Click orb to toggle simulated audio state</p>
    </div>
  );
}

// ============================================================================
// 3. Spotlight Cursor-Follow Card
// ============================================================================
export function SpotlightBentoGrid() {
  const cardRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative w-full max-w-[320px] overflow-hidden rounded-xl border border-neutral-800 bg-neutral-950 p-4 font-mono text-[11px] text-white transition-all"
    >
      {/* Spotlight Radial Light Beam */}
      <div
        className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(220px circle at ${mousePos.x}px ${mousePos.y}px, rgba(255, 255, 255, 0.14), transparent 80%)`,
        }}
      />

      <div className="relative z-10 flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-neutral-100 font-bold uppercase tracking-wider">
            <Zap aria-hidden="true" className="h-3.5 w-3.5" /> Spotlight Card
          </span>
          <span className="rounded bg-neutral-900 border border-neutral-800 px-1.5 py-0.5 text-[9px] text-neutral-400">
            x: {Math.round(mousePos.x)}px
          </span>
        </div>
        <h4 className="text-xs font-semibold text-neutral-100">Cursor-Tracked Luminescence</h4>
        <p className="text-[10px] leading-relaxed text-neutral-400">
          Radial gradient spotlight that updates smoothly from pointer coordinates inside the card bounds.
        </p>
      </div>
    </div>
  );
}

// ============================================================================
// 4. Animated Border Beam Card (Monochrome)
// ============================================================================
export function BorderBeamCard() {
  return (
    <div className="relative w-full max-w-[320px] overflow-hidden rounded-xl bg-neutral-950 p-[1.5px] font-mono text-[11px] text-white">
      {/* Continuous Rotating Monochrome Border Beam */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "linear" }}
        className="absolute -inset-[100%] bg-[conic-gradient(from_0deg,transparent_0deg,transparent_280deg,#a3a3a3_320deg,#ffffff_360deg)]"
      />

      {/* Inner Card Surface */}
      <div className="relative z-10 flex flex-col gap-2.5 rounded-[10px] bg-neutral-950 p-4">
        <div className="flex items-center justify-between border-b border-neutral-800 pb-1.5">
          <span className="font-bold text-white">BORDER_BEAM_v2</span>
          <span className="rounded bg-neutral-900 border border-neutral-700 px-1.5 py-0.5 text-[9px] text-neutral-200 font-semibold">ACTIVE</span>
        </div>
        <p className="text-[10px] leading-relaxed text-neutral-300">
          Monochrome conic-gradient beam tracing the card border using GPU-composited rotation.
        </p>
      </div>
    </div>
  );
}

// ============================================================================
// 5. macOS Physics Floating Dock
// ============================================================================
export function MacOSFloatingDock() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const items = [
    { label: "Finder", icon: FolderGit2 },
    { label: "Terminal", icon: Activity },
    { label: "Database", icon: Server },
    { label: "Globe", icon: Globe2 },
    { label: "AI Core", icon: Brain },
  ];

  return (
    <div className="flex w-full max-w-[320px] flex-col items-center justify-center gap-2 rounded-xl border border-neutral-800 bg-neutral-950 p-4 font-mono text-[11px] text-white">
      <div className="flex items-center gap-2 rounded-2xl border border-neutral-800 bg-neutral-900 p-2">
        {items.map((item, idx) => {
          const Icon = item.icon;
          const isHovered = hoveredIdx === idx;
          const isNeighbor = hoveredIdx !== null && Math.abs(hoveredIdx - idx) === 1;

          const scale = isHovered ? 1.35 : isNeighbor ? 1.12 : 1;

          return (
            <motion.button
              type="button"
              key={item.label}
              aria-label={item.label}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              onFocus={() => setHoveredIdx(idx)}
              onBlur={() => setHoveredIdx(null)}
              animate={{ scale, y: isHovered ? -5 : isNeighbor ? -2 : 0 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
              className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-neutral-800 border border-neutral-700 transition-colors hover:bg-neutral-700"
            >
              <Icon aria-hidden="true" className="h-4 w-4 text-neutral-100" />
              {isHovered && (
                <span className="absolute -top-7 whitespace-nowrap rounded bg-black px-1.5 py-0.5 text-[8px] font-bold text-white border border-neutral-700">
                  {item.label}
                </span>
              )}
            </motion.button>
          );
        })}
      </div>
      <span className="text-[9px] text-neutral-400">Hover or focus icons to trigger spring magnification</span>
    </div>
  );
}

// ============================================================================
// 6. Global Server Latency Demo Preview
// ============================================================================
export function ServerLatencyMatrix() {
  const [nodes, setNodes] = useState([
    { region: "Singapore (sin1)", ping: 18, status: "healthy" },
    { region: "Tokyo (nrt1)", ping: 42, status: "healthy" },
    { region: "Frankfurt (fra1)", ping: 114, status: "healthy" },
    { region: "US-East (iad1)", ping: 148, status: "healthy" },
  ]);

  useEffect(() => {
    const timer = setInterval(() => {
      setNodes((prev) =>
        prev.map((n) => ({
          ...n,
          ping: Math.max(10, n.ping + Math.floor(Math.random() * 7 - 3)),
        }))
      );
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex w-full max-w-[320px] flex-col gap-2 rounded-xl border border-neutral-800 bg-neutral-950 p-3.5 font-mono text-[10px] text-white">
      <div className="flex items-center justify-between border-b border-neutral-800 pb-1.5">
        <span className="flex items-center gap-1.5 font-bold uppercase text-neutral-200">
          <Server aria-hidden="true" className="h-3.5 w-3.5" /> Edge Latency (Demo)
        </span>
        <span className="rounded bg-neutral-900 border border-neutral-700 px-1.5 py-0.5 text-[8px] text-neutral-300 font-bold">
          SIMULATED
        </span>
      </div>

      <div className="flex flex-col gap-1.5 mt-1">
        {nodes.map((node) => (
          <div key={node.region} className="flex items-center justify-between rounded bg-neutral-900/60 px-2 py-1 border border-neutral-800/60">
            <div className="flex items-center gap-1.5">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
              <span className="text-neutral-300">{node.region}</span>
            </div>
            <span className="font-bold text-neutral-200">{node.ping}ms</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================================
// 7. Live Git Commit Branch Graph
// ============================================================================
export function GitCommitFlowGraph() {
  return (
    <div className="flex w-full max-w-[320px] flex-col gap-2 rounded-xl border border-neutral-800 bg-neutral-950 p-3.5 font-mono text-[10px] text-white shadow-xl">
      <div className="flex items-center justify-between border-b border-neutral-800 pb-1.5">
        <span className="flex items-center gap-1.5 font-bold text-purple-400">
          <GitBranch className="h-3.5 w-3.5" /> DAG Branch Tree
        </span>
        <span className="text-neutral-500 text-[9px]">main · 4 commits ahead</span>
      </div>

      <div className="flex flex-col gap-2 py-1 pl-1">
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded-full bg-purple-500 ring-4 ring-purple-500/20" />
          <span className="font-bold text-purple-300">b428746</span>
          <span className="truncate text-neutral-400">fix(pdf): dynamic CDN canvas</span>
        </div>
        <div className="ml-1.5 h-3 w-0.5 bg-neutral-700" />
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded-full bg-emerald-500 ring-4 ring-emerald-500/20" />
          <span className="font-bold text-emerald-300">5465a50</span>
          <span className="truncate text-neutral-400">feat: enterprise UI Kit CLI</span>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 8. Vinyl Disc Interactive Player
// ============================================================================
export function VinylDiscPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="flex w-full max-w-[320px] flex-col gap-3 rounded-xl border border-neutral-800 bg-neutral-950 p-4 font-mono text-[11px] text-white shadow-xl">
      <div className="relative flex items-center justify-between">
        {/* Album Cover */}
        <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-lg bg-gradient-to-tr from-violet-600 to-indigo-600 shadow-xl border border-white/20">
          <Disc3 className="h-8 w-8 text-white/90" />
        </div>

        {/* Sliding & Spinning Vinyl Disc */}
        <motion.div
          animate={{
            x: isPlaying ? 24 : 0,
            rotate: isPlaying ? 360 : 0,
          }}
          transition={{
            x: { duration: 0.4 },
            rotate: { duration: 3, repeat: Infinity, ease: "linear" },
          }}
          className="absolute left-6 h-14 w-14 rounded-full bg-neutral-900 border-2 border-neutral-700 flex items-center justify-center shadow-lg"
        >
          <div className="h-5 w-5 rounded-full bg-indigo-500 border border-white/40" />
        </motion.div>

        {/* Controls */}
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className="relative z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white text-black transition-transform hover:scale-105 active:scale-95 shadow-md"
        >
          {isPlaying ? <Pause className="h-4 w-4 fill-current" /> : <Play className="h-4 w-4 fill-current ml-0.5" />}
        </button>
      </div>

      <div className="flex justify-between items-center text-[10px] text-neutral-400 border-t border-neutral-800/80 pt-2">
        <span className="font-bold text-neutral-200 truncate max-w-[180px]">Cyberpunk Lo-Fi Chillwave</span>
        <span>{isPlaying ? "02:45" : "00:00"}</span>
      </div>
    </div>
  );
}
