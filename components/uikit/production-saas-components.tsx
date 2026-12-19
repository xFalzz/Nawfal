"use client";

import React, { useMemo, useState } from "react";
import {
  ArrowLeftRight,
  Check,
  ChevronDown,
  ChevronRight,
  Laptop,
  Lock,
  Minus,
  Plus,
  RotateCcw,
  ShieldCheck,
  Smartphone,
  Tag,
  Trash2,
} from "lucide-react";

// ─── 1. RBAC PERMISSION MATRIX ─────────────────────────────────────────────────
type RoleName = "Owner" | "Admin" | "Editor" | "Viewer";
type Capability = "Read" | "Write" | "Deploy" | "Billing";

const INITIAL_RBAC: Record<RoleName, Record<Capability, boolean>> = {
  Owner: { Read: true, Write: true, Deploy: true, Billing: true },
  Admin: { Read: true, Write: true, Deploy: true, Billing: false },
  Editor: { Read: true, Write: true, Deploy: false, Billing: false },
  Viewer: { Read: true, Write: false, Deploy: false, Billing: false },
};

const ROLES: RoleName[] = ["Owner", "Admin", "Editor", "Viewer"];
const CAPS: Capability[] = ["Read", "Write", "Deploy", "Billing"];

export function RbacPermissionMatrix() {
  const [matrix, setMatrix] = useState(INITIAL_RBAC);

  const toggleGrant = (role: RoleName, cap: Capability) => {
    if (role === "Owner") return;
    setMatrix((prev) => ({
      ...prev,
      [role]: { ...prev[role], [cap]: !prev[role][cap] },
    }));
  };

  const activeGrants = useMemo(
    () =>
      ROLES.reduce(
        (sum, r) => sum + CAPS.filter((c) => matrix[r][c]).length,
        0
      ),
    [matrix]
  );

  return (
    <div className="w-full max-w-sm rounded-xl border border-neutral-200 bg-white p-3.5 text-neutral-900 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100">
      <div className="mb-2.5 flex items-center justify-between gap-2 border-b border-neutral-200 pb-2 dark:border-neutral-800">
        <div className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-neutral-600 dark:text-neutral-400">
          <ShieldCheck aria-hidden="true" className="h-3.5 w-3.5" />
          <span>RBAC Policy Matrix</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-mono text-[10px] tabular-nums text-neutral-500">
            {activeGrants}/16 grants
          </span>
          <button
            type="button"
            onClick={() => setMatrix(INITIAL_RBAC)}
            aria-label="Reset RBAC defaults"
            className="rounded border border-neutral-200 p-1 text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900 dark:border-neutral-800 dark:hover:bg-neutral-900 dark:hover:text-white"
          >
            <RotateCcw aria-hidden="true" className="h-3 w-3" />
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left font-mono text-[10px]">
          <thead>
            <tr className="text-neutral-500 dark:text-neutral-400">
              <th className="py-1 pr-2 font-medium">Role</th>
              {CAPS.map((cap) => (
                <th key={cap} className="px-1 py-1 text-center font-medium">
                  {cap}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800">
            {ROLES.map((role) => (
              <tr key={role}>
                <td className="py-1.5 pr-2 font-semibold text-neutral-800 dark:text-neutral-200">
                  <span className="inline-flex items-center gap-1">
                    {role}
                    {role === "Owner" && (
                      <Lock
                        aria-hidden="true"
                        className="h-2.5 w-2.5 text-neutral-400"
                      />
                    )}
                  </span>
                </td>
                {CAPS.map((cap) => {
                  const enabled = matrix[role][cap];
                  const locked = role === "Owner";
                  return (
                    <td key={cap} className="px-1 py-1.5 text-center">
                      <button
                        type="button"
                        disabled={locked}
                        aria-pressed={enabled}
                        aria-label={`${role} ${cap} permission`}
                        onClick={() => toggleGrant(role, cap)}
                        className={`inline-flex h-6 w-6 items-center justify-center rounded border transition-colors ${
                          enabled
                            ? "border-neutral-900 bg-neutral-900 text-white dark:border-white dark:bg-white dark:text-black"
                            : "border-neutral-300 bg-transparent text-transparent hover:border-neutral-500 dark:border-neutral-700"
                        } ${locked ? "opacity-55" : ""}`}
                      >
                        <Check aria-hidden="true" className="h-3 w-3" />
                      </button>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── 2. INVOICE LINE-ITEM BUILDER ──────────────────────────────────────────────
interface InvoiceRow {
  id: string;
  label: string;
  qty: number;
  rate: number;
}

const DEFAULT_INVOICE_ROWS: InvoiceRow[] = [
  { id: "r1", label: "Frontend Architecture", qty: 1, rate: 1200 },
  { id: "r2", label: "Design System Tokens", qty: 2, rate: 450 },
];

export function InvoiceLineItemBuilder() {
  const [rows, setRows] = useState<InvoiceRow[]>(DEFAULT_INVOICE_ROWS);
  const [applyTax, setApplyTax] = useState(true);

  const subtotal = rows.reduce((acc, r) => acc + r.qty * r.rate, 0);
  const tax = applyTax ? Math.round(subtotal * 0.11) : 0;
  const total = subtotal + tax;

  const updateQty = (id: string, delta: number) => {
    setRows((prev) =>
      prev.map((r) =>
        r.id === id ? { ...r, qty: Math.max(1, r.qty + delta) } : r
      )
    );
  };

  const addItem = () => {
    setRows((prev) => [
      ...prev,
      {
        id: `r-${Date.now()}`,
        label: `Sprint Deliverable #${prev.length + 1}`,
        qty: 1,
        rate: 300,
      },
    ]);
  };

  const removeItem = (id: string) => {
    setRows((prev) => (prev.length > 1 ? prev.filter((r) => r.id !== id) : prev));
  };

  return (
    <div className="w-full max-w-sm rounded-xl border border-neutral-200 bg-white p-3.5 text-neutral-900 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100">
      <div className="mb-2.5 flex items-center justify-between border-b border-neutral-200 pb-2 dark:border-neutral-800">
        <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-neutral-600 dark:text-neutral-400">
          INV-2026-041
        </span>
        <button
          type="button"
          onClick={addItem}
          className="inline-flex items-center gap-1 rounded border border-neutral-300 bg-neutral-100 px-2 py-0.5 font-mono text-[10px] font-medium text-neutral-900 hover:bg-neutral-200 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-100 dark:hover:bg-neutral-800"
        >
          <Plus aria-hidden="true" className="h-3 w-3" />
          <span>Add Row</span>
        </button>
      </div>

      <div className="max-h-32 space-y-1.5 overflow-y-auto pr-0.5">
        {rows.map((row) => (
          <div
            key={row.id}
            className="flex items-center justify-between gap-2 rounded-md border border-neutral-200 bg-neutral-50 px-2 py-1.5 text-xs dark:border-neutral-800 dark:bg-neutral-900/60"
          >
            <div className="min-w-0 flex-1">
              <p className="truncate font-medium text-[11px]">{row.label}</p>
              <p className="font-mono text-[10px] tabular-nums text-neutral-500">
                ${row.rate.toLocaleString("en-US")} × {row.qty}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-1">
              <button
                type="button"
                aria-label={`Decrease quantity for ${row.label}`}
                onClick={() => updateQty(row.id, -1)}
                className="flex h-6 w-6 items-center justify-center rounded border border-neutral-300 bg-white text-neutral-700 hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-300"
              >
                <Minus aria-hidden="true" className="h-2.5 w-2.5" />
              </button>
              <button
                type="button"
                aria-label={`Increase quantity for ${row.label}`}
                onClick={() => updateQty(row.id, 1)}
                className="flex h-6 w-6 items-center justify-center rounded border border-neutral-300 bg-white text-neutral-700 hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-300"
              >
                <Plus aria-hidden="true" className="h-2.5 w-2.5" />
              </button>
              <button
                type="button"
                aria-label={`Remove ${row.label}`}
                onClick={() => removeItem(row.id)}
                disabled={rows.length <= 1}
                className="flex h-6 w-6 items-center justify-center rounded text-neutral-400 hover:text-neutral-900 disabled:opacity-30 dark:hover:text-white"
              >
                <Trash2 aria-hidden="true" className="h-3 w-3" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-2.5 space-y-1 border-t border-neutral-200 pt-2 font-mono text-[10px] dark:border-neutral-800">
        <div className="flex items-center justify-between text-neutral-500">
          <span>Subtotal</span>
          <span className="tabular-nums">${subtotal.toLocaleString("en-US")}</span>
        </div>
        <div className="flex items-center justify-between text-neutral-500">
          <button
            type="button"
            onClick={() => setApplyTax((v) => !v)}
            className="underline decoration-dotted underline-offset-2 hover:text-neutral-900 dark:hover:text-white"
          >
            VAT 11% ({applyTax ? "On" : "Off"})
          </button>
          <span className="tabular-nums">${tax.toLocaleString("en-US")}</span>
        </div>
        <div className="flex items-center justify-between pt-1 text-xs font-bold text-neutral-900 dark:text-white">
          <span>Total Due</span>
          <span className="tabular-nums">${total.toLocaleString("en-US")}</span>
        </div>
      </div>
    </div>
  );
}

// ─── 3. MULTI-CURRENCY FX CONVERTER ────────────────────────────────────────────
type CurrencyCode = "USD" | "IDR" | "EUR" | "SGD" | "JPY";

const USD_RATES: Record<CurrencyCode, number> = {
  USD: 1,
  IDR: 16250,
  EUR: 0.92,
  SGD: 1.34,
  JPY: 154.2,
};

const CURRENCIES: CurrencyCode[] = ["USD", "IDR", "EUR", "SGD", "JPY"];

export function CurrencyConverterCard() {
  const [amount, setAmount] = useState<string>("250");
  const [from, setFrom] = useState<CurrencyCode>("USD");
  const [to, setTo] = useState<CurrencyCode>("IDR");

  const numericAmount = Math.max(0, Number(amount) || 0);
  const converted = (numericAmount / USD_RATES[from]) * USD_RATES[to];
  const unitRate = USD_RATES[to] / USD_RATES[from];

  const formattedOutput = useMemo(() => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: to,
      maximumFractionDigits: to === "IDR" || to === "JPY" ? 0 : 2,
    }).format(converted);
  }, [converted, to]);

  const handleSwap = () => {
    setFrom(to);
    setTo(from);
  };

  return (
    <div className="w-full max-w-sm rounded-xl border border-neutral-200 bg-white p-3.5 text-neutral-900 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100">
      <div className="mb-2 flex items-center justify-between font-mono text-[10px] text-neutral-500">
        <span className="uppercase tracking-wider">FX Rate Desk</span>
        <div className="flex gap-1">
          {["100", "250", "1000"].map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => setAmount(preset)}
              className={`rounded border px-1.5 py-0.5 tabular-nums ${
                amount === preset
                  ? "border-neutral-900 bg-neutral-900 text-white dark:border-white dark:bg-white dark:text-black"
                  : "border-neutral-200 text-neutral-500 hover:text-neutral-900 dark:border-neutral-800 dark:hover:text-white"
              }`}
            >
              {preset}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-2">
        <input
          type="number"
          min={0}
          aria-label="Source amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="w-full rounded-md border border-neutral-300 bg-neutral-50 px-2.5 py-1.5 font-mono text-xs tabular-nums text-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 dark:border-neutral-700 dark:bg-neutral-900 dark:text-white"
        />
        <select
          aria-label="Source currency"
          value={from}
          onChange={(e) => setFrom(e.target.value as CurrencyCode)}
          className="rounded-md border border-neutral-300 bg-white px-2 py-1.5 font-mono text-xs text-neutral-900 dark:border-neutral-700 dark:bg-neutral-900 dark:text-white"
        >
          {CURRENCIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <button
          type="button"
          onClick={handleSwap}
          aria-label="Swap currencies"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-neutral-300 bg-neutral-100 text-neutral-700 hover:bg-neutral-200 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200"
        >
          <ArrowLeftRight aria-hidden="true" className="h-3.5 w-3.5" />
        </button>
        <select
          aria-label="Target currency"
          value={to}
          onChange={(e) => setTo(e.target.value as CurrencyCode)}
          className="rounded-md border border-neutral-300 bg-white px-2 py-1.5 font-mono text-xs text-neutral-900 dark:border-neutral-700 dark:bg-neutral-900 dark:text-white"
        >
          {CURRENCIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-3 rounded-lg border border-neutral-200 bg-neutral-50 p-2.5 dark:border-neutral-800 dark:bg-neutral-900/70">
        <p className="font-mono text-base font-bold tabular-nums tracking-tight text-neutral-900 dark:text-white">
          {formattedOutput}
        </p>
        <p className="mt-0.5 font-mono text-[10px] tabular-nums text-neutral-500">
          1 {from} = {unitRate >= 100 ? Math.round(unitRate).toLocaleString("en-US") : unitRate.toFixed(4)} {to} (reference rate)
        </p>
      </div>
    </div>
  );
}

// ─── 4. SAAS SEAT & PLAN ESTIMATOR ─────────────────────────────────────────────
type PlanTier = "Starter" | "Pro" | "Scale";

const PLAN_PRICES: Record<PlanTier, number> = {
  Starter: 12,
  Pro: 29,
  Scale: 59,
};

export function PricingTierComparator() {
  const [tier, setTier] = useState<PlanTier>("Pro");
  const [annual, setAnnual] = useState(true);
  const [seats, setSeats] = useState(8);

  const unitPrice = annual
    ? Math.round(PLAN_PRICES[tier] * 0.8)
    : PLAN_PRICES[tier];
  const monthlyTotal = unitPrice * seats;

  return (
    <div className="w-full max-w-sm rounded-xl border border-neutral-200 bg-white p-3.5 text-neutral-900 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100">
      <div className="flex items-center justify-between gap-2">
        <div className="inline-flex rounded-md border border-neutral-200 bg-neutral-100 p-0.5 dark:border-neutral-800 dark:bg-neutral-900">
          {(["Starter", "Pro", "Scale"] as PlanTier[]).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setTier(p)}
              className={`rounded px-2 py-1 font-mono text-[10px] font-semibold transition-colors ${
                tier === p
                  ? "bg-neutral-900 text-white dark:bg-white dark:text-black"
                  : "text-neutral-500 hover:text-neutral-900 dark:hover:text-white"
              }`}
            >
              {p}
            </button>
          ))}
        </div>

        <button
          type="button"
          aria-pressed={annual}
          onClick={() => setAnnual((v) => !v)}
          className="rounded-md border border-neutral-300 bg-neutral-50 px-2 py-1 font-mono text-[10px] text-neutral-700 hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-300"
        >
          {annual ? "Annual -20%" : "Monthly"}
        </button>
      </div>

      <div className="mt-3">
        <div className="flex items-center justify-between font-mono text-[10px] text-neutral-500">
          <span>Team Seats</span>
          <span className="font-semibold tabular-nums text-neutral-900 dark:text-white">
            {seats} seats × ${unitPrice}/mo
          </span>
        </div>
        <input
          type="range"
          min={1}
          max={40}
          aria-label="Number of team seats"
          value={seats}
          onChange={(e) => setSeats(Number(e.target.value))}
          className="mt-1.5 w-full accent-neutral-900 dark:accent-white"
        />
      </div>

      <div className="mt-2.5 flex items-baseline justify-between border-t border-neutral-200 pt-2.5 dark:border-neutral-800">
        <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-500">
          Est. Monthly Total
        </span>
        <span className="font-mono text-lg font-bold tabular-nums text-neutral-900 dark:text-white">
          ${monthlyTotal.toLocaleString("en-US")}
          <span className="text-[10px] font-normal text-neutral-500">/mo</span>
        </span>
      </div>
    </div>
  );
}

// ─── 5. PASSKEY & DEVICE SESSION MANAGER ───────────────────────────────────────
interface DeviceSession {
  id: string;
  device: string;
  location: string;
  type: "desktop" | "mobile";
  current?: boolean;
  lastSeen: string;
}

const INITIAL_SESSIONS: DeviceSession[] = [
  {
    id: "s1",
    device: "Chrome on Windows 11",
    location: "Yogyakarta, ID",
    type: "desktop",
    current: true,
    lastSeen: "Active now",
  },
  {
    id: "s2",
    device: "Safari Passkey · iPhone",
    location: "Jakarta, ID",
    type: "mobile",
    lastSeen: "14m ago",
  },
  {
    id: "s3",
    device: "CLI Token · macOS",
    location: "Singapore, SG",
    type: "desktop",
    lastSeen: "3h ago",
  },
];

export function PasskeySessionManager() {
  const [sessions, setSessions] = useState<DeviceSession[]>(INITIAL_SESSIONS);

  const revokeSession = (id: string) => {
    setSessions((prev) => prev.filter((s) => s.id !== id || s.current));
  };

  const revokeOthers = () => {
    setSessions((prev) => prev.filter((s) => s.current));
  };

  const hasRemote = sessions.some((s) => !s.current);

  return (
    <div className="w-full max-w-sm rounded-xl border border-neutral-200 bg-white p-3.5 text-neutral-900 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100">
      <div className="mb-2.5 flex items-center justify-between border-b border-neutral-200 pb-2 dark:border-neutral-800">
        <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-neutral-600 dark:text-neutral-400">
          Active Sessions ({sessions.length})
        </span>
        {hasRemote ? (
          <button
            type="button"
            onClick={revokeOthers}
            className="font-mono text-[10px] font-semibold text-neutral-900 underline underline-offset-2 hover:opacity-75 dark:text-white"
          >
            Revoke Others
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setSessions(INITIAL_SESSIONS)}
            className="font-mono text-[10px] text-neutral-500 underline underline-offset-2 hover:text-neutral-900 dark:hover:text-white"
          >
            Restore Demo
          </button>
        )}
      </div>

      <ul className="space-y-1.5">
        {sessions.map((session) => (
          <li
            key={session.id}
            className="flex items-center justify-between gap-2 rounded-md border border-neutral-200 bg-neutral-50 px-2.5 py-2 dark:border-neutral-800 dark:bg-neutral-900/60"
          >
            <div className="flex min-w-0 items-center gap-2">
              {session.type === "mobile" ? (
                <Smartphone
                  aria-hidden="true"
                  className="h-3.5 w-3.5 shrink-0 text-neutral-500"
                />
              ) : (
                <Laptop
                  aria-hidden="true"
                  className="h-3.5 w-3.5 shrink-0 text-neutral-500"
                />
              )}
              <div className="min-w-0">
                <p className="truncate text-[11px] font-semibold">
                  {session.device}
                </p>
                <p className="truncate font-mono text-[9px] text-neutral-500">
                  {session.location} · {session.lastSeen}
                </p>
              </div>
            </div>

            {session.current ? (
              <span className="shrink-0 rounded border border-neutral-300 bg-white px-1.5 py-0.5 font-mono text-[9px] font-semibold text-neutral-700 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-300">
                Current
              </span>
            ) : (
              <button
                type="button"
                onClick={() => revokeSession(session.id)}
                className="shrink-0 rounded border border-neutral-300 bg-white px-2 py-0.5 font-mono text-[10px] font-medium text-neutral-800 hover:bg-neutral-900 hover:text-white dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-200 dark:hover:bg-white dark:hover:text-black"
              >
                Revoke
              </button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

// ─── 6. AUDIT TRAIL TIMELINE ───────────────────────────────────────────────────
type AuditScope = "All" | "Auth" | "Deploy" | "Billing";

interface AuditRecord {
  id: string;
  scope: Exclude<AuditScope, "All">;
  action: string;
  actor: string;
  time: string;
  meta: string;
}

const AUDIT_RECORDS: AuditRecord[] = [
  {
    id: "a1",
    scope: "Deploy",
    action: "Promoted build v5.5.0 to production",
    actor: "nawfal@nawfal.site",
    time: "02m ago",
    meta: '{"region":"sin1","commit":"4ce70f2","status":200}',
  },
  {
    id: "a2",
    scope: "Auth",
    action: "Rotated production webhook signing key",
    actor: "security-bot",
    time: "18m ago",
    meta: '{"algorithm":"HMAC-SHA256","ttl":"90d"}',
  },
  {
    id: "a3",
    scope: "Billing",
    action: "Updated seat quota limit to 25 members",
    actor: "nawfal@nawfal.site",
    time: "1h ago",
    meta: '{"plan":"pro","seats":25,"currency":"USD"}',
  },
];

export function AuditTrailTimeline() {
  const [scope, setScope] = useState<AuditScope>("All");
  const [expandedId, setExpandedId] = useState<string | null>("a1");

  const visible =
    scope === "All"
      ? AUDIT_RECORDS
      : AUDIT_RECORDS.filter((r) => r.scope === scope);

  return (
    <div className="w-full max-w-sm rounded-xl border border-neutral-200 bg-white p-3.5 text-neutral-900 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100">
      <div className="mb-2.5 flex items-center justify-between gap-1 border-b border-neutral-200 pb-2 dark:border-neutral-800">
        {(["All", "Auth", "Deploy", "Billing"] as AuditScope[]).map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setScope(item)}
            className={`rounded px-2 py-0.5 font-mono text-[10px] font-semibold transition-colors ${
              scope === item
                ? "bg-neutral-900 text-white dark:bg-white dark:text-black"
                : "text-neutral-500 hover:text-neutral-900 dark:hover:text-white"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="space-y-1.5">
        {visible.map((rec) => {
          const isOpen = expandedId === rec.id;
          return (
            <div
              key={rec.id}
              className="rounded-md border border-neutral-200 bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-900/60"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setExpandedId(isOpen ? null : rec.id)}
                className="flex w-full items-start justify-between gap-2 p-2 text-left"
              >
                <div className="flex min-w-0 items-start gap-1.5">
                  {isOpen ? (
                    <ChevronDown
                      aria-hidden="true"
                      className="mt-0.5 h-3 w-3 shrink-0 text-neutral-500"
                    />
                  ) : (
                    <ChevronRight
                      aria-hidden="true"
                      className="mt-0.5 h-3 w-3 shrink-0 text-neutral-500"
                    />
                  )}
                  <div className="min-w-0">
                    <p className="truncate text-[11px] font-medium">
                      {rec.action}
                    </p>
                    <p className="font-mono text-[9px] text-neutral-500">
                      {rec.actor} · {rec.scope}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 font-mono text-[9px] tabular-nums text-neutral-500">
                  {rec.time}
                </span>
              </button>
              {isOpen && (
                <pre className="overflow-x-auto border-t border-neutral-200 bg-white px-2.5 py-1.5 font-mono text-[9px] text-neutral-700 dark:border-neutral-800 dark:bg-black dark:text-neutral-300">
                  <code>{rec.meta}</code>
                </pre>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── 7. CHECKOUT ORDER SUMMARY WITH PROMO CODE ─────────────────────────────────
export function CheckoutOrderSummary() {
  const [qty, setQty] = useState(2);
  const [shipping, setShipping] = useState<"standard" | "express">("standard");
  const [promoInput, setPromoInput] = useState("");
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoError, setPromoError] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState(false);

  const unitPrice = 49;
  const subtotal = qty * unitPrice;
  const shippingCost =
    appliedPromo === "FREESHIP" ? 0 : shipping === "express" ? 15 : 5;
  const discount = appliedPromo === "NAWFAL20" ? Math.round(subtotal * 0.2) : 0;
  const grandTotal = subtotal - discount + shippingCost;

  const applyCode = (e: React.FormEvent) => {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (code === "NAWFAL20" || code === "FREESHIP") {
      setAppliedPromo(code);
      setPromoError(null);
    } else {
      setPromoError("Try NAWFAL20 or FREESHIP");
    }
  };

  if (confirmed) {
    return (
      <div className="w-full max-w-sm rounded-xl border border-neutral-200 bg-white p-4 text-center text-neutral-900 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100">
        <div className="mx-auto mb-2 flex h-8 w-8 items-center justify-center rounded-full bg-neutral-900 text-white dark:bg-white dark:text-black">
          <Check aria-hidden="true" className="h-4 w-4" />
        </div>
        <p className="text-xs font-semibold">Order #NWF-8841 Confirmed</p>
        <p className="mt-1 font-mono text-[10px] tabular-nums text-neutral-500">
          Charged ${grandTotal.toLocaleString("en-US")} ({qty} license{qty > 1 ? "s" : ""})
        </p>
        <button
          type="button"
          onClick={() => setConfirmed(false)}
          className="mt-3 rounded-md border border-neutral-300 px-3 py-1 font-mono text-[10px] font-medium hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-900"
        >
          Back to Summary
        </button>
      </div>
    );
  }

  return (
    <div className="w-full max-w-sm rounded-xl border border-neutral-200 bg-white p-3.5 text-neutral-900 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100">
      <div className="flex items-center justify-between gap-2 border-b border-neutral-200 pb-2 dark:border-neutral-800">
        <div>
          <p className="text-xs font-semibold">Pro Team Kit License</p>
          <p className="font-mono text-[10px] tabular-nums text-neutral-500">
            ${unitPrice} each
          </p>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            aria-label="Decrease quantity"
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            className="flex h-6 w-6 items-center justify-center rounded border border-neutral-300 dark:border-neutral-700"
          >
            <Minus aria-hidden="true" className="h-3 w-3" />
          </button>
          <span className="w-5 text-center font-mono text-xs font-semibold tabular-nums">
            {qty}
          </span>
          <button
            type="button"
            aria-label="Increase quantity"
            onClick={() => setQty((q) => Math.min(20, q + 1))}
            className="flex h-6 w-6 items-center justify-center rounded border border-neutral-300 dark:border-neutral-700"
          >
            <Plus aria-hidden="true" className="h-3 w-3" />
          </button>
        </div>
      </div>

      <form onSubmit={applyCode} className="mt-2.5 flex gap-1.5">
        <div className="relative flex-1">
          <Tag
            aria-hidden="true"
            className="pointer-events-none absolute left-2 top-1/2 h-3 w-3 -translate-y-1/2 text-neutral-400"
          />
          <input
            type="text"
            aria-label="Promo code"
            value={promoInput}
            onChange={(e) => setPromoInput(e.target.value)}
            placeholder="Code: NAWFAL20"
            className="w-full rounded border border-neutral-300 bg-neutral-50 py-1 pl-7 pr-2 font-mono text-[10px] uppercase text-neutral-900 dark:border-neutral-700 dark:bg-neutral-900 dark:text-white"
          />
        </div>
        <button
          type="submit"
          className="rounded border border-neutral-300 bg-neutral-100 px-2.5 py-1 font-mono text-[10px] font-semibold text-neutral-900 hover:bg-neutral-200 dark:border-neutral-700 dark:bg-neutral-800 dark:text-white"
        >
          Apply
        </button>
      </form>
      {promoError && (
        <p className="mt-1 font-mono text-[9px] text-neutral-500">
          {promoError}
        </p>
      )}

      <div className="mt-2.5 flex gap-1.5 font-mono text-[10px]">
        {(["standard", "express"] as const).map((mode) => (
          <button
            key={mode}
            type="button"
            onClick={() => setShipping(mode)}
            className={`flex-1 rounded border py-1 capitalize ${
              shipping === mode
                ? "border-neutral-900 bg-neutral-900 text-white dark:border-white dark:bg-white dark:text-black"
                : "border-neutral-200 text-neutral-500 dark:border-neutral-800"
            }`}
          >
            {mode} (${mode === "express" ? 15 : 5})
          </button>
        ))}
      </div>

      <div className="mt-2.5 flex items-center justify-between border-t border-neutral-200 pt-2 dark:border-neutral-800">
        <div className="font-mono text-[10px] tabular-nums text-neutral-500">
          {discount > 0 ? `Saved $${discount} · ` : ""}Total{" "}
          <strong className="text-xs text-neutral-900 dark:text-white">
            ${grandTotal}
          </strong>
        </div>
        <button
          type="button"
          onClick={() => setConfirmed(true)}
          className="rounded-md bg-neutral-900 px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-wide text-white hover:opacity-90 dark:bg-white dark:text-black"
        >
          Place Order
        </button>
      </div>
    </div>
  );
}
