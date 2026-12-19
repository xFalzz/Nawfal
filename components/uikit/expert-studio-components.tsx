"use client";

import React, { useRef, useState } from "react";
import {
  Archive,
  CheckCircle2,
  ChevronRight,
  Cpu,
  Download,
  FileText,
  SlidersHorizontal,
  Terminal,
  Trash2,
} from "lucide-react";

// ============================================================================
// 9. LLM Model Routing Matrix
// ============================================================================
const ROUTING_MODES = [
  { id: "fast", label: "Fast", model: "gemini-3.1-flash-lite", ttft: "140ms", cost: "$0.10 / 1M" },
  { id: "balanced", label: "Balanced", model: "gemini-3.1-flash", ttft: "280ms", cost: "$0.35 / 1M" },
  { id: "reasoning", label: "Reasoning", model: "gemini-3.1-pro", ttft: "620ms", cost: "$2.50 / 1M" },
] as const;

export function ModelRoutingMatrix() {
  const [mode, setMode] = useState<(typeof ROUTING_MODES)[number]>(ROUTING_MODES[0]);

  return (
    <div className="flex w-full max-w-[320px] flex-col gap-3 rounded-xl border border-neutral-800 bg-neutral-950 p-3.5 font-mono text-[10px] text-neutral-100">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 font-semibold text-white">
          <Cpu aria-hidden="true" className="h-3.5 w-3.5 text-neutral-400" />
          Model Router
        </span>
        <span className="rounded border border-neutral-800 bg-neutral-900 px-1.5 py-0.5 text-[9px] text-emerald-400">
          Active
        </span>
      </div>

      <div className="grid grid-cols-3 gap-1 rounded-lg border border-neutral-800 bg-black p-1">
        {ROUTING_MODES.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setMode(m)}
            className={`rounded-md py-1 text-[10px] font-medium transition-colors ${
              mode.id === m.id
                ? "bg-white text-black"
                : "text-neutral-400 hover:text-white"
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      <div className="rounded-lg border border-neutral-800 bg-neutral-900/60 p-2.5">
        <p className="font-semibold text-white">{mode.model}</p>
        <div className="mt-2 grid grid-cols-2 gap-2 border-t border-neutral-800 pt-2 text-[9px]">
          <div>
            <span className="block text-neutral-500">TTFT</span>
            <span className="tabular-nums text-neutral-200">{mode.ttft}</span>
          </div>
          <div>
            <span className="block text-neutral-500">Input Cost</span>
            <span className="tabular-nums text-neutral-200">{mode.cost}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 10. Grounded RAG Citation Viewer
// ============================================================================
const SOURCES = [
  { id: 1, doc: "kelir-architecture.md", score: "0.96", excerpt: "Okapi BM25 lexical scoring retrieves verified museum bibliography chunks before prompt assembly." },
  { id: 2, doc: "mediapipe-hands.ts", score: "0.91", excerpt: "21-point hand landmark tracking executes locally on WebAssembly with zero cloud video uploads." },
];

export function RagCitationViewer() {
  const [activeId, setActiveId] = useState<number>(1);
  const current = SOURCES.find((s) => s.id === activeId) ?? SOURCES[0];

  return (
    <div className="flex w-full max-w-[330px] flex-col gap-2.5 rounded-xl border border-neutral-800 bg-neutral-950 p-3.5 text-neutral-100">
      <p className="text-[11px] leading-relaxed text-neutral-200">
        Kelir pairs hybrid BM25 retrieval{" "}
        <button
          type="button"
          onClick={() => setActiveId(1)}
          className={`inline-flex h-4 min-w-[18px] items-center justify-center rounded px-1 font-mono text-[9px] font-semibold transition-colors ${
            activeId === 1 ? "bg-white text-black" : "bg-neutral-800 text-neutral-300 hover:text-white"
          }`}
        >
          1
        </button>{" "}
        with local MediaPipe hand tracking{" "}
        <button
          type="button"
          onClick={() => setActiveId(2)}
          className={`inline-flex h-4 min-w-[18px] items-center justify-center rounded px-1 font-mono text-[9px] font-semibold transition-colors ${
            activeId === 2 ? "bg-white text-black" : "bg-neutral-800 text-neutral-300 hover:text-white"
          }`}
        >
          2
        </button>{" "}
        for offline-first spatial curation.
      </p>

      <div className="rounded-lg border border-neutral-800 bg-black p-2.5 font-mono text-[9px]">
        <div className="mb-1 flex items-center justify-between text-neutral-400">
          <span className="inline-flex items-center gap-1 text-neutral-200">
            <FileText aria-hidden="true" className="h-3 w-3" />
            [{current.id}] {current.doc}
          </span>
          <span className="tabular-nums text-emerald-400">sim {current.score}</span>
        </div>
        <p className="font-sans text-[10px] leading-relaxed text-neutral-400">
          {current.excerpt}
        </p>
      </div>
    </div>
  );
}

// ============================================================================
// 11. Agent Tool-Call Execution Trace
// ============================================================================
const TRACE_STEPS = [
  { name: "search_knowledge", ms: 42, args: '{"query":"58 certs"}', result: "58 records matched" },
  { name: "verify_schema", ms: 18, args: '{"strict":true}', result: "valid JSON payload" },
  { name: "stream_answer", ms: 164, args: '{"model":"flash-lite"}', result: "completed (0 errs)" },
];

export function AgentToolCallTrace() {
  const [openIdx, setOpenIdx] = useState<number>(0);

  return (
    <div className="flex w-full max-w-[330px] flex-col gap-1.5 rounded-xl border border-neutral-800 bg-neutral-950 p-3 font-mono text-[10px] text-neutral-100">
      <div className="mb-1 flex items-center justify-between border-b border-neutral-800 pb-1.5">
        <span className="inline-flex items-center gap-1.5 font-semibold text-white">
          <Terminal aria-hidden="true" className="h-3 w-3 text-neutral-400" />
          Tool Execution Trace
        </span>
        <span className="tabular-nums text-[9px] text-neutral-400">224ms total</span>
      </div>

      {TRACE_STEPS.map((step, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div key={step.name} className="overflow-hidden rounded-md border border-neutral-800 bg-black">
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? -1 : idx)}
              className="flex w-full items-center justify-between px-2.5 py-1.5 text-left hover:bg-neutral-900"
            >
              <span className="flex items-center gap-1.5 text-neutral-200">
                <ChevronRight
                  aria-hidden="true"
                  className={`h-3 w-3 text-neutral-500 transition-transform ${isOpen ? "rotate-90" : ""}`}
                />
                {step.name}
              </span>
              <span className="flex items-center gap-1.5 tabular-nums text-[9px] text-neutral-400">
                <CheckCircle2 aria-hidden="true" className="h-2.5 w-2.5 text-emerald-400" />
                {step.ms}ms
              </span>
            </button>
            {isOpen && (
              <div className="border-t border-neutral-900 px-3 py-1.5 text-[9px] text-neutral-400">
                <p>args: <span className="text-neutral-300">{step.args}</span></p>
                <p>out: <span className="text-emerald-400">{step.result}</span></p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

// ============================================================================
// 12. Interactive SVG Sparkline KPI Deck
// ============================================================================
const SERIES = {
  "7D": [24, 38, 34, 52, 49, 68, 82],
  "30D": [18, 22, 35, 31, 44, 62, 74],
};

export function SparklineKpiDeck() {
  const [range, setRange] = useState<"7D" | "30D">("7D");
  const [hoverIdx, setHoverIdx] = useState<number>(6);
  const pts = SERIES[range];

  const coords = pts.map((v, i) => ({
    x: (i / (pts.length - 1)) * 220 + 10,
    y: 54 - (v / 100) * 44,
    v,
  }));

  const pathD = coords
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(" ");

  return (
    <div className="flex w-full max-w-[310px] flex-col gap-2 rounded-xl border border-neutral-800 bg-neutral-950 p-3.5 font-mono text-neutral-100">
      <div className="flex items-start justify-between">
        <div>
          <span className="text-[9px] uppercase tracking-wider text-neutral-500">
            Throughput
          </span>
          <p className="text-lg font-bold tabular-nums text-white">
            {coords[hoverIdx]?.v ?? 82}.4k{" "}
            <span className="text-[10px] font-medium text-emerald-400">+18.2%</span>
          </p>
        </div>
        <div className="flex rounded border border-neutral-800 bg-black p-0.5 text-[9px]">
          {(["7D", "30D"] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRange(r)}
              className={`rounded px-1.5 py-0.5 ${
                range === r ? "bg-white font-semibold text-black" : "text-neutral-400"
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      <svg viewBox="0 0 240 60" className="h-14 w-full overflow-visible">
        <path
          d={pathD}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          className="text-neutral-200"
        />
        {coords.map((p, idx) => (
          <g key={idx}>
            <circle
              cx={p.x}
              cy={p.y}
              r={hoverIdx === idx ? 4 : 2.2}
              className={`cursor-pointer transition-all ${
                hoverIdx === idx ? "fill-white" : "fill-neutral-500 hover:fill-white"
              }`}
              onMouseEnter={() => setHoverIdx(idx)}
            />
          </g>
        ))}
      </svg>
    </div>
  );
}

// ============================================================================
// 13. Multi-Environment Feature Flag Matrix
// ============================================================================
export function FeatureFlagMatrix() {
  const [flags, setFlags] = useState({ dev: true, staging: true, prod: false });
  const [rollout, setRollout] = useState(35);

  const toggle = (env: keyof typeof flags) =>
    setFlags((prev) => ({ ...prev, [env]: !prev[env] }));

  return (
    <div className="flex w-full max-w-[310px] flex-col gap-3 rounded-xl border border-neutral-800 bg-neutral-950 p-3.5 font-mono text-[10px] text-neutral-100">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 font-semibold text-white">
          <SlidersHorizontal aria-hidden="true" className="h-3.5 w-3.5 text-neutral-400" />
          edge_rag_v2
        </span>
        <span className="tabular-nums text-[9px] text-neutral-400">{rollout}% rollout</span>
      </div>

      <div className="grid grid-cols-3 gap-1.5">
        {(["dev", "staging", "prod"] as const).map((env) => (
          <button
            key={env}
            type="button"
            onClick={() => toggle(env)}
            className={`flex flex-col items-center gap-1 rounded-lg border py-1.5 uppercase transition-colors ${
              flags[env]
                ? "border-neutral-600 bg-neutral-900 text-white"
                : "border-neutral-800 bg-black text-neutral-500"
            }`}
          >
            <span className="text-[9px]">{env}</span>
            <span
              className={`h-1.5 w-5 rounded-full ${
                flags[env] ? "bg-emerald-400" : "bg-neutral-700"
              }`}
            />
          </button>
        ))}
      </div>

      <div className="space-y-1">
        <input
          type="range"
          min={0}
          max={100}
          aria-label="Canary rollout percentage"
          value={rollout}
          onChange={(e) => setRollout(Number(e.target.value))}
          className="h-1 w-full cursor-pointer accent-white"
        />
      </div>
    </div>
  );
}

// ============================================================================
// 14. Before/After Clip-Path Comparison Slider
// ============================================================================
export function BeforeAfterCompareSlider() {
  const [pos, setPos] = useState(50);

  return (
    <div className="flex w-full max-w-[310px] flex-col gap-2">
      <div className="relative h-32 w-full select-none overflow-hidden rounded-xl border border-neutral-800 font-mono text-[10px]">
        {/* Dark Layer */}
        <div className="absolute inset-0 flex flex-col justify-between bg-neutral-950 p-3 text-white">
          <span className="w-fit rounded border border-neutral-700 px-1.5 py-0.5 text-[9px]">
            DARK SURFACE
          </span>
          <p className="text-xs font-semibold">Obsidian Contrast #0A0A0A</p>
        </div>

        {/* Light Clipped Layer */}
        <div
          style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
          className="absolute inset-0 flex flex-col justify-between bg-neutral-100 p-3 text-neutral-950"
        >
          <span className="w-fit rounded border border-neutral-300 bg-white px-1.5 py-0.5 text-[9px]">
            LIGHT SURFACE
          </span>
          <p className="text-xs font-semibold">Gallery Chalk #F5F5F5</p>
        </div>

        {/* Divider Line */}
        <div
          style={{ left: `${pos}%` }}
          className="pointer-events-none absolute inset-y-0 w-px bg-neutral-500"
        />
      </div>

      <input
        type="range"
        min={5}
        max={95}
        value={pos}
        aria-label="Compare light and dark theme surfaces"
        onChange={(e) => setPos(Number(e.target.value))}
        className="h-1 w-full cursor-ew-resize accent-neutral-900 dark:accent-white"
      />
    </div>
  );
}

// ============================================================================
// 15. Pointer Spotlight Metric Bento
// ============================================================================
export function SpotlightMetricBento() {
  const cardRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 140, y: 60 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    setCoords({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMove}
      className="relative w-full max-w-[310px] overflow-hidden rounded-xl border border-neutral-800 bg-neutral-950 p-4 font-mono text-neutral-100"
    >
      <div
        aria-hidden="true"
        style={{
          background: `radial-gradient(160px circle at ${coords.x}px ${coords.y}px, rgba(255,255,255,0.12), transparent 70%)`,
        }}
        className="pointer-events-none absolute inset-0"
      />
      <div className="relative z-10 flex flex-col gap-3">
        <div className="flex items-center justify-between text-[9px] text-neutral-500">
          <span>SPOTLIGHT SURFACE</span>
          <span className="tabular-nums">
            {Math.round(coords.x)}, {Math.round(coords.y)}
          </span>
        </div>
        <div className="grid grid-cols-2 gap-3 border-t border-neutral-800 pt-3">
          <div>
            <p className="text-[9px] text-neutral-500">P99 LATENCY</p>
            <p className="text-base font-bold tabular-nums text-white">24ms</p>
          </div>
          <div>
            <p className="text-[9px] text-neutral-500">UPTIME</p>
            <p className="text-base font-bold tabular-nums text-white">99.98%</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 16. Batch Selection Bar with Hold-to-Delete Confirmation
// ============================================================================
export function ContextualActionDrawer() {
  const [count, setCount] = useState(3);
  const [status, setStatus] = useState("Ready");
  const [holding, setHolding] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const startHold = () => {
    setHolding(true);
    timerRef.current = setTimeout(() => {
      setHolding(false);
      setCount(0);
      setStatus("Deleted");
    }, 900);
  };

  const endHold = () => {
    setHolding(false);
    if (timerRef.current) clearTimeout(timerRef.current);
  };

  return (
    <div className="flex w-full max-w-[320px] flex-col gap-2 rounded-xl border border-neutral-800 bg-neutral-950 p-3 font-mono text-[10px] text-neutral-100">
      <div className="flex items-center justify-between">
        <span className="tabular-nums text-neutral-300">
          {count} {count === 1 ? "item" : "items"} selected
        </span>
        <button
          type="button"
          onClick={() => {
            setCount(3);
            setStatus("Ready");
          }}
          className="text-[9px] text-neutral-500 hover:text-white"
        >
          {status === "Ready" ? "Reset" : `${status} · Undo`}
        </button>
      </div>

      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => setStatus("Archived")}
          className="inline-flex flex-1 items-center justify-center gap-1 rounded-md border border-neutral-800 bg-neutral-900 py-1.5 text-[10px] text-neutral-200 hover:bg-neutral-800"
        >
          <Archive aria-hidden="true" className="h-3 w-3" />
          <span>Archive</span>
        </button>
        <button
          type="button"
          onClick={() => setStatus("Exported")}
          className="inline-flex flex-1 items-center justify-center gap-1 rounded-md border border-neutral-800 bg-neutral-900 py-1.5 text-[10px] text-neutral-200 hover:bg-neutral-800"
        >
          <Download aria-hidden="true" className="h-3 w-3" />
          <span>Export</span>
        </button>
        <button
          type="button"
          onPointerDown={startHold}
          onPointerUp={endHold}
          onPointerLeave={endHold}
          className="relative inline-flex flex-1 items-center justify-center gap-1 overflow-hidden rounded-md border border-neutral-700 bg-black py-1.5 text-[10px] text-white"
        >
          <span
            aria-hidden="true"
            style={{
              clipPath: holding ? "inset(0 0% 0 0)" : "inset(0 100% 0 0)",
              transition: holding ? "clip-path 900ms linear" : "clip-path 180ms ease-out",
            }}
            className="absolute inset-0 bg-white/20"
          />
          <Trash2 aria-hidden="true" className="relative z-10 h-3 w-3" />
          <span className="relative z-10">Hold Del</span>
        </button>
      </div>
    </div>
  );
}
