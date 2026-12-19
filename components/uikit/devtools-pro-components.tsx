"use client";

import React, { useMemo, useState } from "react";
import {
  Activity,
  Check,
  ChevronDown,
  ChevronRight,
  Clock,
  Copy,
  Eye,
  EyeOff,
  Play,
  Plus,
  Search,
  Trash2,
} from "lucide-react";

// ─── 15. HTTP REQUEST PLAYGROUND ───────────────────────────────────────────────
type HttpMethod = "GET" | "POST" | "PATCH" | "DELETE";

const MOCK_RESPONSES: Record<HttpMethod, { status: number; ms: number; body: string }> = {
  GET: {
    status: 200,
    ms: 34,
    body: '{\n  "ok": true,\n  "registry": "nawfal-ui",\n  "components": 92\n}',
  },
  POST: {
    status: 201,
    ms: 68,
    body: '{\n  "created": true,\n  "id": "dep_94a1c",\n  "region": "sin1"\n}',
  },
  PATCH: {
    status: 200,
    ms: 49,
    body: '{\n  "updated": true,\n  "version": "5.5.0"\n}',
  },
  DELETE: {
    status: 204,
    ms: 27,
    body: '{\n  "deleted": true,\n  "revoked": 1\n}',
  },
};

export function HttpRequestPlayground() {
  const [method, setMethod] = useState<HttpMethod>("GET");
  const [endpoint, setEndpoint] = useState("/api/v1/registry");
  const [response, setResponse] = useState(MOCK_RESPONSES.GET);
  const [copied, setCopied] = useState(false);

  const sendRequest = () => {
    const base = MOCK_RESPONSES[method];
    setResponse({
      ...base,
      ms: base.ms + ((endpoint.length * 7) % 19),
    });
  };

  const copyResponse = () => {
    navigator.clipboard.writeText(response.body);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="w-full max-w-sm rounded-xl border border-neutral-200 bg-white p-3.5 text-neutral-900 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100">
      <div className="flex items-center gap-1.5">
        <select
          aria-label="HTTP method"
          value={method}
          onChange={(e) => setMethod(e.target.value as HttpMethod)}
          className="rounded border border-neutral-300 bg-neutral-100 px-2 py-1.5 font-mono text-[10px] font-bold text-neutral-900 dark:border-neutral-700 dark:bg-neutral-900 dark:text-white"
        >
          {(["GET", "POST", "PATCH", "DELETE"] as HttpMethod[]).map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
        <input
          type="text"
          aria-label="Endpoint path"
          value={endpoint}
          onChange={(e) => setEndpoint(e.target.value)}
          className="min-w-0 flex-1 rounded border border-neutral-300 bg-neutral-50 px-2 py-1.5 font-mono text-[10px] dark:border-neutral-700 dark:bg-neutral-900"
        />
        <button
          type="button"
          onClick={sendRequest}
          className="inline-flex shrink-0 items-center gap-1 rounded bg-neutral-900 px-2.5 py-1.5 font-mono text-[10px] font-semibold text-white hover:opacity-90 dark:bg-white dark:text-black"
        >
          <Play aria-hidden="true" className="h-3 w-3" />
          <span>Send</span>
        </button>
      </div>

      <div className="mt-2.5 overflow-hidden rounded-lg border border-neutral-200 dark:border-neutral-800">
        <div className="flex items-center justify-between border-b border-neutral-200 bg-neutral-50 px-2.5 py-1 font-mono text-[9px] dark:border-neutral-800 dark:bg-neutral-900">
          <span className="tabular-nums font-semibold">
            HTTP {response.status} · {response.ms}ms
          </span>
          <button
            type="button"
            onClick={copyResponse}
            className="inline-flex items-center gap-1 text-neutral-500 hover:text-neutral-900 dark:hover:text-white"
          >
            {copied ? (
              <Check aria-hidden="true" className="h-3 w-3" />
            ) : (
              <Copy aria-hidden="true" className="h-3 w-3" />
            )}
            <span>{copied ? "Copied" : "JSON"}</span>
          </button>
        </div>
        <pre className="overflow-x-auto bg-neutral-950 p-2.5 font-mono text-[10px] leading-relaxed text-neutral-200">
          <code>{response.body}</code>
        </pre>
      </div>
    </div>
  );
}

// ─── 16. ENV VARIABLE SECRET EDITOR ────────────────────────────────────────────
type EnvScope = "Prod" | "Preview" | "Dev";

interface EnvRow {
  id: string;
  key: string;
  value: string;
  scope: EnvScope;
  revealed: boolean;
}

const INITIAL_ENVS: EnvRow[] = [
  { id: "e1", key: "DATABASE_URL", value: "postgres://prod-sin1:5432/app", scope: "Prod", revealed: false },
  { id: "e2", key: "GEMINI_API_KEY", value: "AIzaSy-demo-token-9481", scope: "Preview", revealed: false },
];

export function EnvVariableEditor() {
  const [rows, setRows] = useState<EnvRow[]>(INITIAL_ENVS);
  const [newKey, setNewKey] = useState("");
  const [newVal, setNewVal] = useState("");
  const [copiedEnv, setCopiedEnv] = useState(false);

  const addEnv = (e: React.FormEvent) => {
    e.preventDefault();
    const k = newKey.trim().toUpperCase().replace(/[^A-Z0-9_]/g, "_");
    if (!k || !newVal.trim()) return;
    setRows((prev) => [
      ...prev,
      { id: `e-${Date.now()}`, key: k, value: newVal.trim(), scope: "Dev", revealed: false },
    ]);
    setNewKey("");
    setNewVal("");
  };

  const cycleScope = (id: string) => {
    const order: EnvScope[] = ["Prod", "Preview", "Dev"];
    setRows((prev) =>
      prev.map((r) =>
        r.id === id
          ? { ...r, scope: order[(order.indexOf(r.scope) + 1) % order.length] }
          : r
      )
    );
  };

  const copyAllEnv = () => {
    const dump = rows.map((r) => `${r.key}="${r.value}"`).join("\n");
    navigator.clipboard.writeText(dump);
    setCopiedEnv(true);
    setTimeout(() => setCopiedEnv(false), 1400);
  };

  return (
    <div className="w-full max-w-sm rounded-xl border border-neutral-200 bg-white p-3.5 text-neutral-900 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100">
      <div className="mb-2 flex items-center justify-between border-b border-neutral-200 pb-2 font-mono text-[10px] dark:border-neutral-800">
        <span className="font-semibold uppercase tracking-wider text-neutral-600 dark:text-neutral-400">
          .env Vault ({rows.length})
        </span>
        <button
          type="button"
          onClick={copyAllEnv}
          className="inline-flex items-center gap-1 rounded border border-neutral-300 px-2 py-0.5 text-[10px] hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-900"
        >
          {copiedEnv ? <Check aria-hidden="true" className="h-3 w-3" /> : <Copy aria-hidden="true" className="h-3 w-3" />}
          <span>{copiedEnv ? "Copied" : "Copy .env"}</span>
        </button>
      </div>

      <ul className="max-h-24 space-y-1.5 overflow-y-auto">
        {rows.map((r) => (
          <li
            key={r.id}
            className="flex items-center justify-between gap-1.5 rounded border border-neutral-200 bg-neutral-50 px-2 py-1 font-mono text-[10px] dark:border-neutral-800 dark:bg-neutral-900/60"
          >
            <div className="min-w-0 flex-1">
              <p className="truncate font-semibold">{r.key}</p>
              <p className="truncate text-[9px] text-neutral-500">
                {r.revealed ? r.value : "••••••••••••••••"}
              </p>
            </div>
            <button
              type="button"
              onClick={() => cycleScope(r.id)}
              className="shrink-0 rounded border border-neutral-300 bg-white px-1.5 py-0.5 text-[9px] dark:border-neutral-700 dark:bg-neutral-950"
            >
              {r.scope}
            </button>
            <button
              type="button"
              aria-label={`Toggle reveal ${r.key}`}
              onClick={() =>
                setRows((prev) =>
                  prev.map((row) =>
                    row.id === r.id ? { ...row, revealed: !row.revealed } : row
                  )
                )
              }
              className="p-1 text-neutral-500 hover:text-neutral-900 dark:hover:text-white"
            >
              {r.revealed ? <EyeOff aria-hidden="true" className="h-3 w-3" /> : <Eye aria-hidden="true" className="h-3 w-3" />}
            </button>
            <button
              type="button"
              aria-label={`Delete ${r.key}`}
              onClick={() => setRows((prev) => prev.filter((row) => row.id !== r.id))}
              className="p-1 text-neutral-400 hover:text-neutral-900 dark:hover:text-white"
            >
              <Trash2 aria-hidden="true" className="h-3 w-3" />
            </button>
          </li>
        ))}
      </ul>

      <form onSubmit={addEnv} className="mt-2 flex gap-1">
        <input
          type="text"
          aria-label="New environment key"
          value={newKey}
          onChange={(e) => setNewKey(e.target.value)}
          placeholder="KEY_NAME"
          className="w-1/2 rounded border border-neutral-300 bg-neutral-50 px-2 py-1 font-mono text-[10px] uppercase dark:border-neutral-700 dark:bg-neutral-900"
        />
        <input
          type="text"
          aria-label="New environment value"
          value={newVal}
          onChange={(e) => setNewVal(e.target.value)}
          placeholder="value"
          className="w-1/2 rounded border border-neutral-300 bg-neutral-50 px-2 py-1 font-mono text-[10px] dark:border-neutral-700 dark:bg-neutral-900"
        />
        <button
          type="submit"
          aria-label="Add environment variable"
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded bg-neutral-900 text-white dark:bg-white dark:text-black"
        >
          <Plus aria-hidden="true" className="h-3.5 w-3.5" />
        </button>
      </form>
    </div>
  );
}

// ─── 17. CRON SCHEDULE BUILDER ─────────────────────────────────────────────────
const CRON_PRESETS = [
  { label: "5m", expr: "*/5 * * * *", desc: "Every 5 minutes", next: ["03:20", "03:25", "03:30"] },
  { label: "Hourly", expr: "0 * * * *", desc: "At minute 0 past every hour", next: ["04:00", "05:00", "06:00"] },
  { label: "Daily", expr: "0 2 * * *", desc: "Every day at 02:00 UTC", next: ["Tomorrow 02:00", "+2d 02:00", "+3d 02:00"] },
  { label: "Weekly", expr: "0 9 * * 1", desc: "Every Monday at 09:00 UTC", next: ["Mon 09:00", "Next Mon 09:00", "+3w Mon 09:00"] },
];

export function CronScheduleBuilder() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [copied, setCopied] = useState(false);

  const active = CRON_PRESETS[selectedIdx];
  const parts = active.expr.split(" ");
  const fieldLabels = ["MIN", "HR", "DOM", "MON", "DOW"];

  const copyExpr = () => {
    navigator.clipboard.writeText(active.expr);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="w-full max-w-sm rounded-xl border border-neutral-200 bg-white p-3.5 text-neutral-900 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100">
      <div className="mb-2.5 flex items-center justify-between gap-1">
        <span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-neutral-500">
          <Clock aria-hidden="true" className="h-3 w-3" />
          <span>Cron Studio</span>
        </span>
        <div className="flex gap-1">
          {CRON_PRESETS.map((p, idx) => (
            <button
              key={p.label}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className={`rounded px-1.5 py-0.5 font-mono text-[9px] font-semibold ${
                selectedIdx === idx
                  ? "bg-neutral-900 text-white dark:bg-white dark:text-black"
                  : "border border-neutral-200 text-neutral-500 dark:border-neutral-800"
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-5 gap-1.5 font-mono">
        {parts.map((val, i) => (
          <div
            key={fieldLabels[i]}
            className="rounded-md border border-neutral-200 bg-neutral-50 py-1.5 text-center dark:border-neutral-800 dark:bg-neutral-900"
          >
            <p className="text-xs font-bold tabular-nums">{val}</p>
            <p className="text-[8px] text-neutral-500">{fieldLabels[i]}</p>
          </div>
        ))}
      </div>

      <div className="mt-2.5 flex items-center justify-between gap-2 rounded-md border border-neutral-200 bg-neutral-50 px-2.5 py-1.5 dark:border-neutral-800 dark:bg-neutral-900/60">
        <div className="min-w-0">
          <p className="truncate text-[11px] font-medium">{active.desc}</p>
          <p className="truncate font-mono text-[9px] text-neutral-500">
            Next: {active.next.join(" · ")}
          </p>
        </div>
        <button
          type="button"
          onClick={copyExpr}
          aria-label="Copy cron expression"
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded border border-neutral-300 bg-white dark:border-neutral-700 dark:bg-neutral-950"
        >
          {copied ? <Check aria-hidden="true" className="h-3 w-3" /> : <Copy aria-hidden="true" className="h-3 w-3" />}
        </button>
      </div>
    </div>
  );
}

// ─── 18. SCHEMA JSON TREE EXPLORER ─────────────────────────────────────────────
const SAMPLE_SCHEMA = {
  package: "nawfal-ui",
  version: "5.5.0",
  strictMonochrome: true,
  deployment: {
    runtime: "edge",
    regions: ["sin1", "iad1", "fra1"],
  },
};

export function SchemaJsonExplorer() {
  const [expanded, setExpanded] = useState(true);
  const [query, setQuery] = useState("");
  const [copiedPath, setCopiedPath] = useState<string | null>(null);

  const flatRows = useMemo(
    () => [
      { path: "$.package", key: "package", val: `"${SAMPLE_SCHEMA.package}"`, type: "string", depth: 0 },
      { path: "$.version", key: "version", val: `"${SAMPLE_SCHEMA.version}"`, type: "string", depth: 0 },
      { path: "$.strictMonochrome", key: "strictMonochrome", val: "true", type: "boolean", depth: 0 },
      { path: "$.deployment.runtime", key: "deployment.runtime", val: `"${SAMPLE_SCHEMA.deployment.runtime}"`, type: "string", depth: 1 },
      { path: "$.deployment.regions[0]", key: "deployment.regions", val: '["sin1", "iad1", "fra1"]', type: "array", depth: 1 },
    ],
    []
  );

  const visible = flatRows.filter((row) => {
    if (!expanded && row.depth > 0) return false;
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return row.key.toLowerCase().includes(q) || row.val.toLowerCase().includes(q);
  });

  const copyPath = (path: string) => {
    navigator.clipboard.writeText(path);
    setCopiedPath(path);
    setTimeout(() => setCopiedPath(null), 1200);
  };

  return (
    <div className="w-full max-w-sm rounded-xl border border-neutral-200 bg-white p-3.5 text-neutral-900 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100">
      <div className="mb-2 flex items-center gap-1.5">
        <div className="relative flex-1">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-2 top-1/2 h-3 w-3 -translate-y-1/2 text-neutral-400"
          />
          <input
            type="search"
            aria-label="Filter JSON keys"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter keys..."
            className="w-full rounded border border-neutral-300 bg-neutral-50 py-1 pl-6 pr-2 font-mono text-[10px] dark:border-neutral-700 dark:bg-neutral-900"
          />
        </div>
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="inline-flex shrink-0 items-center gap-1 rounded border border-neutral-300 px-2 py-1 font-mono text-[10px] dark:border-neutral-700"
        >
          {expanded ? <ChevronDown aria-hidden="true" className="h-3 w-3" /> : <ChevronRight aria-hidden="true" className="h-3 w-3" />}
          <span>{expanded ? "Collapse" : "Expand"}</span>
        </button>
      </div>

      <ul className="space-y-1 font-mono text-[10px]">
        {visible.map((row) => (
          <li key={row.path}>
            <button
              type="button"
              onClick={() => copyPath(row.path)}
              className="flex w-full items-center justify-between gap-2 rounded border border-transparent px-1.5 py-1 text-left hover:border-neutral-200 hover:bg-neutral-50 dark:hover:border-neutral-800 dark:hover:bg-neutral-900"
            >
              <span className="truncate">
                <span className="font-semibold text-neutral-900 dark:text-white">
                  {row.key}
                </span>
                <span className="text-neutral-400">: </span>
                <span className="text-neutral-600 dark:text-neutral-400">
                  {row.val}
                </span>
              </span>
              <span className="shrink-0 rounded border border-neutral-200 px-1 py-0.5 text-[8px] uppercase text-neutral-500 dark:border-neutral-800">
                {copiedPath === row.path ? "Copied" : row.type}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

// ─── 19. 30-DAY UPTIME STATUS GRID ─────────────────────────────────────────────
const SERVICES = [
  { name: "API Gateway", sla: "99.98%", incidents: [11] },
  { name: "Postgres Primary", sla: "100.0%", incidents: [] as number[] },
  { name: "Edge CDN", sla: "99.95%", incidents: [4, 21] },
];

export function UptimeStatusGrid() {
  const [selected, setSelected] = useState<{ service: string; day: number; ok: boolean } | null>(null);

  return (
    <div className="w-full max-w-sm rounded-xl border border-neutral-200 bg-white p-3.5 text-neutral-900 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100">
      <div className="mb-2.5 flex items-center justify-between border-b border-neutral-200 pb-2 font-mono text-[10px] dark:border-neutral-800">
        <span className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-wider text-neutral-600 dark:text-neutral-400">
          <Activity aria-hidden="true" className="h-3.5 w-3.5" />
          <span>30-Day SLA</span>
        </span>
        <span className="tabular-nums text-neutral-500">
          {selected
            ? `${selected.service} · Day ${selected.day} (${selected.ok ? "100%" : "99.4%"})`
            : "All Systems Operational"}
        </span>
      </div>

      <div className="space-y-2.5">
        {SERVICES.map((svc) => (
          <div key={svc.name}>
            <div className="mb-1 flex items-center justify-between font-mono text-[10px]">
              <span className="font-medium">{svc.name}</span>
              <span className="tabular-nums text-neutral-500">{svc.sla}</span>
            </div>
            <div className="grid grid-cols-24 gap-0.5" style={{ gridTemplateColumns: "repeat(24, minmax(0, 1fr))" }}>
              {Array.from({ length: 24 }, (_, idx) => {
                const degraded = svc.incidents.includes(idx);
                return (
                  <button
                    key={idx}
                    type="button"
                    aria-label={`${svc.name} day ${idx + 1} ${degraded ? "degraded" : "operational"}`}
                    onMouseEnter={() =>
                      setSelected({ service: svc.name, day: idx + 1, ok: !degraded })
                    }
                    onClick={() =>
                      setSelected({ service: svc.name, day: idx + 1, ok: !degraded })
                    }
                    className={`h-4 rounded-[2px] transition-opacity hover:opacity-75 ${
                      degraded
                        ? "bg-neutral-400 dark:bg-neutral-600"
                        : "bg-neutral-900 dark:bg-neutral-100"
                    }`}
                  />
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── 20. ACTIVITY HEATMAP CONTRIBUTION GRID ────────────────────────────────────
type HeatmapMetric = "Deploys" | "Commits" | "PRs";

const METRIC_SEEDS: Record<HeatmapMetric, number> = {
  Deploys: 3,
  Commits: 7,
  PRs: 11,
};

export function HeatmapContributionGrid() {
  const [metric, setMetric] = useState<HeatmapMetric>("Deploys");
  const [activeCell, setActiveCell] = useState<{ day: number; value: number } | null>(null);

  const cells = useMemo(() => {
    const seed = METRIC_SEEDS[metric];
    return Array.from({ length: 56 }, (_, i) => {
      const level = ((i * seed + (i % 5) * 3) % 13) % 5;
      return { day: i + 1, level, value: level * 4 };
    });
  }, [metric]);

  const total = cells.reduce((sum, c) => sum + c.value, 0);

  const levelClasses = [
    "bg-neutral-100 dark:bg-neutral-900",
    "bg-neutral-300 dark:bg-neutral-700",
    "bg-neutral-500 dark:bg-neutral-500",
    "bg-neutral-700 dark:bg-neutral-300",
    "bg-neutral-900 dark:bg-white",
  ];

  return (
    <div className="w-full max-w-sm rounded-xl border border-neutral-200 bg-white p-3.5 text-neutral-900 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100">
      <div className="mb-2 flex items-center justify-between gap-2">
        <div className="inline-flex rounded border border-neutral-200 bg-neutral-100 p-0.5 font-mono text-[9px] dark:border-neutral-800 dark:bg-neutral-900">
          {(["Deploys", "Commits", "PRs"] as HeatmapMetric[]).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => {
                setMetric(m);
                setActiveCell(null);
              }}
              className={`rounded px-2 py-0.5 ${
                metric === m
                  ? "bg-neutral-900 font-semibold text-white dark:bg-white dark:text-black"
                  : "text-neutral-500"
              }`}
            >
              {m}
            </button>
          ))}
        </div>
        <span className="font-mono text-[10px] tabular-nums text-neutral-500">
          {activeCell
            ? `Day ${activeCell.day}: ${activeCell.value}`
            : `${total} total`}
        </span>
      </div>

      <div
        className="grid gap-1"
        style={{ gridTemplateColumns: "repeat(14, minmax(0, 1fr))" }}
      >
        {cells.map((cell) => (
          <button
            key={cell.day}
            type="button"
            aria-label={`Day ${cell.day}: ${cell.value} ${metric}`}
            onMouseEnter={() => setActiveCell({ day: cell.day, value: cell.value })}
            onClick={() => setActiveCell({ day: cell.day, value: cell.value })}
            className={`aspect-square w-full rounded-[3px] border border-neutral-200/70 transition-transform hover:scale-110 dark:border-neutral-800/70 ${levelClasses[cell.level]}`}
          />
        ))}
      </div>

      <div className="mt-2 flex items-center justify-between font-mono text-[9px] text-neutral-500">
        <span>8-Week Rolling Window</span>
        <div className="flex items-center gap-1">
          <span>Less</span>
          {levelClasses.map((cls, i) => (
            <span
              key={i}
              aria-hidden="true"
              className={`h-2.5 w-2.5 rounded-[2px] border border-neutral-300/40 dark:border-neutral-700/40 ${cls}`}
            />
          ))}
          <span>More</span>
        </div>
      </div>
    </div>
  );
}
