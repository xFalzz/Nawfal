"use client";

import React, { useMemo, useRef, useState } from "react";
import {
  ArrowUpDown,
  Calendar,
  Check,
  CheckSquare,
  Copy,
  Eye,
  EyeOff,
  FileUp,
  KeyRound,
  RefreshCw,
  RotateCcw,
  Search,
  Send,
  Square,
  Trash2,
  X,
} from "lucide-react";

// ============================================================================
// 1. Interactive Sortable & Filterable Data Table
// ============================================================================
const TABLE_ROWS = [
  { id: "svc-01", service: "edge-auth", status: "Healthy", latency: 18, rpm: 4280 },
  { id: "svc-02", service: "rag-index", status: "Healthy", latency: 42, rpm: 1940 },
  { id: "svc-03", service: "img-worker", status: "Degraded", latency: 146, rpm: 620 },
  { id: "svc-04", service: "billing-api", status: "Healthy", latency: 29, rpm: 1120 },
];

export function InteractiveDataTable() {
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState<"latency" | "rpm">("latency");
  const [asc, setAsc] = useState(true);

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TABLE_ROWS.filter(
      (r) =>
        !q ||
        r.service.toLowerCase().includes(q) ||
        r.status.toLowerCase().includes(q)
    ).sort((a, b) => (asc ? a[sortBy] - b[sortBy] : b[sortBy] - a[sortBy]));
  }, [query, sortBy, asc]);

  const toggleSort = (col: "latency" | "rpm") => {
    if (sortBy === col) setAsc(!asc);
    else {
      setSortBy(col);
      setAsc(true);
    }
  };

  return (
    <div className="flex w-full max-w-[330px] flex-col overflow-hidden rounded-xl border border-neutral-800 bg-neutral-950 font-mono text-[10px] text-neutral-100">
      <div className="flex items-center gap-2 border-b border-neutral-800 px-3 py-2">
        <Search aria-hidden="true" className="h-3 w-3 text-neutral-500" />
        <input
          type="search"
          aria-label="Filter services"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filter service..."
          className="w-full bg-transparent text-[10px] text-white placeholder:text-neutral-500 focus:outline-none"
        />
        <span className="shrink-0 text-[9px] tabular-nums text-neutral-500">
          {rows.length}/4
        </span>
      </div>

      <table className="w-full border-collapse text-left">
        <thead>
          <tr className="border-b border-neutral-800 bg-neutral-900/60 text-[9px] uppercase text-neutral-400">
            <th className="px-3 py-1.5 font-medium">Service</th>
            <th className="px-2 py-1.5 font-medium">State</th>
            <th className="px-2 py-1.5 text-right font-medium">
              <button
                type="button"
                onClick={() => toggleSort("latency")}
                className="inline-flex items-center gap-0.5 hover:text-white"
              >
                <span>ms</span>
                <ArrowUpDown aria-hidden="true" className="h-2.5 w-2.5" />
              </button>
            </th>
            <th className="px-3 py-1.5 text-right font-medium">
              <button
                type="button"
                onClick={() => toggleSort("rpm")}
                className="inline-flex items-center gap-0.5 hover:text-white"
              >
                <span>rpm</span>
                <ArrowUpDown aria-hidden="true" className="h-2.5 w-2.5" />
              </button>
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-neutral-900">
          {rows.map((r) => (
            <tr key={r.id} className="hover:bg-neutral-900/60">
              <td className="px-3 py-1.5 font-medium text-neutral-200">{r.service}</td>
              <td className="px-2 py-1.5">
                <span className="inline-flex items-center gap-1 rounded border border-neutral-800 bg-neutral-900 px-1.5 py-0.5 text-[9px] text-neutral-300">
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      r.status === "Healthy" ? "bg-emerald-400" : "bg-neutral-400"
                    }`}
                  />
                  {r.status}
                </span>
              </td>
              <td className="px-2 py-1.5 text-right tabular-nums text-neutral-300">
                {r.latency}
              </td>
              <td className="px-3 py-1.5 text-right tabular-nums text-neutral-400">
                {r.rpm.toLocaleString("en-US")}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ============================================================================
// 2. Interactive Kanban Task Card
// ============================================================================
const STATUS_CYCLE = ["Backlog", "In Progress", "In Review", "Done"] as const;

export function KanbanTaskCard() {
  const [statusIdx, setStatusIdx] = useState(1);
  const [tasks, setTasks] = useState([
    { id: 1, label: "Define Zod API schema", done: true },
    { id: 2, label: "Add optimistic UI rollback", done: true },
    { id: 3, label: "Run Playwright E2E suite", done: false },
  ]);

  const completed = tasks.filter((t) => t.done).length;
  const pct = Math.round((completed / tasks.length) * 100);

  const toggleTask = (id: number) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  };

  return (
    <div className="flex w-full max-w-[310px] flex-col gap-2.5 rounded-xl border border-neutral-800 bg-neutral-950 p-3.5 text-neutral-100">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[9px] uppercase tracking-wider text-neutral-500">
          ENG-412
        </span>
        <button
          type="button"
          onClick={() => setStatusIdx((i) => (i + 1) % STATUS_CYCLE.length)}
          className="rounded border border-neutral-700 bg-neutral-900 px-2 py-0.5 font-mono text-[9px] font-medium text-neutral-200 transition-colors hover:border-neutral-500 hover:text-white"
        >
          {STATUS_CYCLE[statusIdx]}
        </button>
      </div>

      <p className="text-xs font-semibold leading-snug text-white">
        Ship multi-tenant webhook retry queue
      </p>

      <div className="space-y-1">
        {tasks.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => toggleTask(t.id)}
            className="flex w-full items-center gap-2 rounded px-1 py-0.5 text-left text-[10px] transition-colors hover:bg-neutral-900"
          >
            {t.done ? (
              <CheckSquare aria-hidden="true" className="h-3 w-3 shrink-0 text-white" />
            ) : (
              <Square aria-hidden="true" className="h-3 w-3 shrink-0 text-neutral-600" />
            )}
            <span className={t.done ? "text-neutral-500 line-through" : "text-neutral-200"}>
              {t.label}
            </span>
          </button>
        ))}
      </div>

      <div className="space-y-1 pt-0.5">
        <div className="flex items-center justify-between font-mono text-[9px] text-neutral-400">
          <span>Progress</span>
          <span className="tabular-nums">{completed}/{tasks.length} ({pct}%)</span>
        </div>
        <div className="h-1 w-full overflow-hidden rounded-full bg-neutral-800">
          <div
            className="h-full bg-white transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 3. SaaS Billing & Usage Quota Meter
// ============================================================================
export function BillingUsageMeter() {
  const [cycle, setCycle] = useState<"monthly" | "annual">("monthly");
  const price = cycle === "monthly" ? 49 : 39;

  const quotas = [
    { label: "API Requests", used: "842k", max: "1M", pct: 84 },
    { label: "Vector Embeddings", used: "1.2 GB", max: "2 GB", pct: 60 },
    { label: "Edge Bandwidth", used: "310 GB", max: "500 GB", pct: 62 },
  ];

  return (
    <div className="flex w-full max-w-[310px] flex-col gap-3 rounded-xl border border-neutral-800 bg-neutral-950 p-3.5 text-neutral-100">
      <div className="flex items-center justify-between">
        <div>
          <p className="font-mono text-[9px] uppercase tracking-wider text-neutral-500">
            Pro Workspace
          </p>
          <p className="font-mono text-base font-bold tabular-nums text-white">
            ${price}
            <span className="text-[10px] font-normal text-neutral-400">/mo</span>
          </p>
        </div>
        <div className="flex rounded-md border border-neutral-800 bg-neutral-900 p-0.5 font-mono text-[9px]">
          {(["monthly", "annual"] as const).map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCycle(c)}
              className={`rounded px-2 py-0.5 capitalize transition-colors ${
                cycle === c ? "bg-white font-semibold text-black" : "text-neutral-400 hover:text-white"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2 border-t border-neutral-800 pt-2.5">
        {quotas.map((q) => (
          <div key={q.label} className="space-y-1">
            <div className="flex items-center justify-between font-mono text-[9px]">
              <span className="text-neutral-300">{q.label}</span>
              <span className="tabular-nums text-neutral-400">
                {q.used} / {q.max}
              </span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-neutral-900">
              <div
                className="h-full rounded-full bg-neutral-200 transition-all"
                style={{ width: `${q.pct}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================================
// 4. API Key Vault Manager
// ============================================================================
export function ApiKeyVaultManager() {
  const [revealed, setRevealed] = useState(false);
  const [copied, setCopied] = useState(false);
  const [suffix, setSuffix] = useState("9f4a8c2e");

  const fullKey = `nf_live_42xK9mPq${suffix}`;
  const maskedKey = `nf_live_••••••••${suffix.slice(-4)}`;

  const handleCopy = () => {
    navigator.clipboard?.writeText(fullKey);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const handleRotate = () => {
    const next = Math.random().toString(16).slice(2, 10);
    setSuffix(next);
  };

  return (
    <div className="flex w-full max-w-[320px] flex-col gap-2.5 rounded-xl border border-neutral-800 bg-neutral-950 p-3.5 font-mono text-[10px] text-neutral-100">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 font-semibold text-white">
          <KeyRound aria-hidden="true" className="h-3.5 w-3.5 text-neutral-400" />
          Production API Key
        </span>
        <span className="rounded border border-neutral-800 bg-neutral-900 px-1.5 py-0.5 text-[9px] text-neutral-400">
          read · write
        </span>
      </div>

      <div className="flex items-center justify-between gap-2 rounded-lg border border-neutral-800 bg-black px-2.5 py-2">
        <code className="truncate text-[10px] text-neutral-200">
          {revealed ? fullKey : maskedKey}
        </code>
        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={() => setRevealed(!revealed)}
            aria-label={revealed ? "Hide API key" : "Reveal API key"}
            className="rounded p-1 text-neutral-400 hover:bg-neutral-900 hover:text-white"
          >
            {revealed ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
          </button>
          <button
            type="button"
            onClick={handleCopy}
            aria-label="Copy API key"
            className="rounded p-1 text-neutral-400 hover:bg-neutral-900 hover:text-white"
          >
            {copied ? (
              <Check className="h-3 w-3 text-emerald-400" />
            ) : (
              <Copy className="h-3 w-3" />
            )}
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between pt-0.5 text-[9px] text-neutral-500">
        <span>Last used 2m ago</span>
        <button
          type="button"
          onClick={handleRotate}
          className="inline-flex items-center gap-1 rounded border border-neutral-800 bg-neutral-900 px-2 py-0.5 text-neutral-300 hover:border-neutral-600 hover:text-white"
        >
          <RefreshCw aria-hidden="true" className="h-2.5 w-2.5" />
          <span>Rotate</span>
        </button>
      </div>
    </div>
  );
}

// ============================================================================
// 5. Webhook Event Delivery Inspector
// ============================================================================
const WEBHOOK_EVENTS = [
  { id: "evt_91a", topic: "checkout.completed", status: 200, ms: 64, payload: '{"order":"ord_482","amount":4900}' },
  { id: "evt_92b", topic: "invoice.paid", status: 200, ms: 48, payload: '{"invoice":"inv_119","paid":true}' },
  { id: "evt_93c", topic: "sync.retry", status: 429, ms: 210, payload: '{"error":"rate_limited","retry_in":5}' },
];

export function WebhookEventInspector() {
  const [selected, setSelected] = useState(0);
  const [replayed, setReplayed] = useState(false);

  const active = WEBHOOK_EVENTS[selected];

  const handleReplay = () => {
    setReplayed(true);
    setTimeout(() => setReplayed(false), 1400);
  };

  return (
    <div className="flex w-full max-w-[330px] flex-col gap-2 rounded-xl border border-neutral-800 bg-neutral-950 p-3 font-mono text-[10px] text-neutral-100">
      <div className="flex items-center justify-between border-b border-neutral-800 pb-2">
        <span className="font-semibold text-white">Webhook Inspector</span>
        <button
          type="button"
          onClick={handleReplay}
          className="inline-flex items-center gap-1 rounded border border-neutral-700 bg-neutral-900 px-2 py-0.5 text-[9px] text-neutral-200 hover:bg-neutral-800"
        >
          {replayed ? (
            <>
              <Check aria-hidden="true" className="h-2.5 w-2.5 text-emerald-400" />
              <span>Replayed</span>
            </>
          ) : (
            <>
              <Send aria-hidden="true" className="h-2.5 w-2.5" />
              <span>Replay</span>
            </>
          )}
        </button>
      </div>

      <div className="flex flex-col gap-1">
        {WEBHOOK_EVENTS.map((ev, idx) => (
          <button
            key={ev.id}
            type="button"
            onClick={() => setSelected(idx)}
            className={`flex items-center justify-between rounded-md px-2 py-1 text-left transition-colors ${
              selected === idx
                ? "bg-neutral-800 text-white"
                : "text-neutral-400 hover:bg-neutral-900"
            }`}
          >
            <span className="truncate">{ev.topic}</span>
            <span className="flex shrink-0 items-center gap-2 tabular-nums text-[9px]">
              <span className={ev.status === 200 ? "text-emerald-400" : "text-neutral-300"}>
                {ev.status}
              </span>
              <span className="text-neutral-500">{ev.ms}ms</span>
            </span>
          </button>
        ))}
      </div>

      <pre className="overflow-x-auto rounded-md border border-neutral-800 bg-black p-2 text-[9px] text-neutral-300">
        <code>{active.payload}</code>
      </pre>
    </div>
  );
}

// ============================================================================
// 6. Date Range Preset Picker
// ============================================================================
const DATE_PRESETS = [
  { id: "24h", label: "24H", range: "Dec 19 - Dec 20, 2026" },
  { id: "7d", label: "7D", range: "Dec 13 - Dec 20, 2026" },
  { id: "30d", label: "30D", range: "Nov 20 - Dec 20, 2026" },
  { id: "90d", label: "90D", range: "Sep 21 - Dec 20, 2026" },
  { id: "ytd", label: "YTD", range: "Jan 01 - Dec 20, 2026" },
];

export function DateRangePresetPicker() {
  const [preset, setPreset] = useState(DATE_PRESETS[2]);

  return (
    <div className="flex w-full max-w-[310px] flex-col gap-2.5 rounded-xl border border-neutral-800 bg-neutral-950 p-3.5 font-mono text-[10px] text-neutral-100">
      <div className="flex items-center justify-between rounded-lg border border-neutral-800 bg-black px-2.5 py-2">
        <span className="inline-flex items-center gap-2 text-neutral-200">
          <Calendar aria-hidden="true" className="h-3.5 w-3.5 text-neutral-400" />
          <span className="tabular-nums">{preset.range}</span>
        </span>
        <span className="rounded bg-neutral-900 px-1.5 py-0.5 text-[9px] text-neutral-400">
          UTC+7
        </span>
      </div>

      <div className="grid grid-cols-5 gap-1">
        {DATE_PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setPreset(p)}
            className={`rounded-md border py-1 text-[10px] font-medium transition-colors ${
              preset.id === p.id
                ? "border-white bg-white text-black"
                : "border-neutral-800 bg-neutral-900 text-neutral-400 hover:text-white"
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>
    </div>
  );
}

// ============================================================================
// 7. Multi-Select Tag Combobox
// ============================================================================
const ALL_TAGS = ["Next.js", "TypeScript", "Three.js", "GSAP", "Supabase", "Prisma", "Python"];

export function MultiTagCombobox() {
  const [selected, setSelected] = useState<string[]>(["Next.js", "TypeScript"]);
  const [query, setQuery] = useState("");

  const available = ALL_TAGS.filter(
    (t) =>
      !selected.includes(t) &&
      t.toLowerCase().includes(query.trim().toLowerCase())
  );

  const addTag = (tag: string) => {
    setSelected((prev) => [...prev, tag]);
    setQuery("");
  };

  const removeTag = (tag: string) => {
    setSelected((prev) => prev.filter((t) => t !== tag));
  };

  return (
    <div className="flex w-full max-w-[310px] flex-col gap-2 rounded-xl border border-neutral-800 bg-neutral-950 p-3 font-mono text-[10px] text-neutral-100">
      <div className="flex flex-wrap items-center gap-1.5 rounded-lg border border-neutral-800 bg-black p-2">
        {selected.map((tag) => (
          <span
            key={tag}
            className="inline-flex items-center gap-1 rounded border border-neutral-700 bg-neutral-900 px-1.5 py-0.5 text-[9px] text-neutral-100"
          >
            {tag}
            <button
              type="button"
              onClick={() => removeTag(tag)}
              aria-label={`Remove ${tag}`}
              className="text-neutral-400 hover:text-white"
            >
              <X className="h-2.5 w-2.5" />
            </button>
          </span>
        ))}
        <input
          type="text"
          aria-label="Filter stack tags"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && available[0]) {
              e.preventDefault();
              addTag(available[0]);
            } else if (e.key === "Backspace" && !query && selected.length) {
              removeTag(selected[selected.length - 1]);
            }
          }}
          placeholder="Add tag..."
          className="min-w-[64px] flex-1 bg-transparent text-[10px] text-white placeholder:text-neutral-600 focus:outline-none"
        />
      </div>

      <div className="flex flex-wrap gap-1">
        {available.slice(0, 4).map((tag) => (
          <button
            key={tag}
            type="button"
            onClick={() => addTag(tag)}
            className="rounded border border-neutral-800 bg-neutral-900 px-2 py-0.5 text-[9px] text-neutral-300 transition-colors hover:border-neutral-600 hover:text-white"
          >
            + {tag}
          </button>
        ))}
        {available.length === 0 && (
          <button
            type="button"
            onClick={() => setSelected(["Next.js", "TypeScript"])}
            className="inline-flex items-center gap-1 text-[9px] text-neutral-500 hover:text-white"
          >
            <RotateCcw className="h-2.5 w-2.5" /> Reset tags
          </button>
        )}
      </div>
    </div>
  );
}

// ============================================================================
// 8. Interactive File Upload Dropzone
// ============================================================================
export function FileUploadDropzone() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [files, setFiles] = useState([
    { name: "architecture-spec.pdf", size: "1.4 MB" },
  ]);

  const handleFiles = (list: FileList | null) => {
    if (!list || !list.length) return;
    const added = Array.from(list).map((f) => ({
      name: f.name,
      size: `${Math.max(0.1, f.size / (1024 * 1024)).toFixed(1)} MB`,
    }));
    setFiles((prev) => [...added, ...prev].slice(0, 3));
  };

  return (
    <div className="flex w-full max-w-[310px] flex-col gap-2 rounded-xl border border-neutral-800 bg-neutral-950 p-3 font-mono text-[10px] text-neutral-100">
      <input
        ref={inputRef}
        type="file"
        multiple
        className="hidden"
        onChange={(e) => handleFiles(e.target.files)}
      />
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          handleFiles(e.dataTransfer.files);
        }}
        className={`flex flex-col items-center justify-center gap-1 rounded-lg border border-dashed px-3 py-4 text-center transition-colors ${
          dragging
            ? "border-white bg-neutral-900 text-white"
            : "border-neutral-700 bg-black text-neutral-400 hover:border-neutral-500 hover:text-neutral-200"
        }`}
      >
        <FileUp aria-hidden="true" className="h-4 w-4" />
        <span className="text-[10px] font-medium">Drop files or click to browse</span>
        <span className="text-[9px] text-neutral-500">PDF, PNG, JSON up to 10MB</span>
      </button>

      {files.length > 0 && (
        <div className="flex flex-col gap-1">
          {files.map((f, i) => (
            <div
              key={`${f.name}-${i}`}
              className="flex items-center justify-between rounded-md border border-neutral-800 bg-neutral-900/70 px-2.5 py-1.5"
            >
              <span className="truncate text-neutral-200">{f.name}</span>
              <div className="flex shrink-0 items-center gap-2 pl-2">
                <span className="tabular-nums text-[9px] text-neutral-500">{f.size}</span>
                <button
                  type="button"
                  onClick={() => setFiles((prev) => prev.filter((_, idx) => idx !== i))}
                  aria-label={`Remove ${f.name}`}
                  className="text-neutral-500 hover:text-white"
                >
                  <Trash2 className="h-3 w-3" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
