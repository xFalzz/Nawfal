"use client";

import React, { useMemo, useState } from "react";
import {
  Bell,
  Bold,
  Calendar,
  Check,
  CheckCheck,
  Code,
  Copy,
  Eye,
  EyeOff,
  Heading2,
  Italic,
  KeyRound,
  List,
  MessageSquare,
  RefreshCw,
  Send,
  ThumbsUp,
  UserPlus,
  X,
} from "lucide-react";

// ─── 8. RICH MARKDOWN COMPOSER ─────────────────────────────────────────────────
export function RichMarkdownComposer() {
  const [mode, setMode] = useState<"write" | "preview">("write");
  const [content, setContent] = useState(
    "## Release Notes v5.5\n- Added **20 production** primitives\n- Shipped `npx nawfal-ui` CLI update"
  );

  const insertToken = (snippet: string) => {
    setMode("write");
    setContent((prev) => `${prev}${prev.endsWith("\n") ? "" : " "}${snippet}`);
  };

  const wordCount = content.trim() ? content.trim().split(/\s+/).length : 0;

  return (
    <div className="w-full max-w-sm rounded-xl border border-neutral-200 bg-white text-neutral-900 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100">
      <div className="flex items-center justify-between border-b border-neutral-200 px-2.5 py-1.5 dark:border-neutral-800">
        <div className="flex items-center gap-0.5">
          {[
            { icon: Heading2, label: "Heading", snippet: "\n## Heading" },
            { icon: Bold, label: "Bold", snippet: "**bold**" },
            { icon: Italic, label: "Italic", snippet: "*italic*" },
            { icon: Code, label: "Inline code", snippet: "`code`" },
            { icon: List, label: "Bullet list", snippet: "\n- Item" },
          ].map((tool) => {
            const Icon = tool.icon;
            return (
              <button
                key={tool.label}
                type="button"
                aria-label={`Insert ${tool.label}`}
                onClick={() => insertToken(tool.snippet)}
                className="flex h-6 w-6 items-center justify-center rounded text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-900 dark:hover:text-white"
              >
                <Icon aria-hidden="true" className="h-3 w-3" />
              </button>
            );
          })}
        </div>

        <div className="inline-flex rounded border border-neutral-200 bg-neutral-100 p-0.5 font-mono text-[9px] dark:border-neutral-800 dark:bg-neutral-900">
          {(["write", "preview"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setMode(tab)}
              className={`rounded px-2 py-0.5 uppercase ${
                mode === tab
                  ? "bg-neutral-900 font-semibold text-white dark:bg-white dark:text-black"
                  : "text-neutral-500"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {mode === "write" ? (
        <textarea
          aria-label="Markdown editor content"
          rows={4}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="block w-full resize-none bg-transparent p-2.5 font-mono text-[11px] leading-relaxed text-neutral-900 focus-visible:outline-none dark:text-neutral-100"
        />
      ) : (
        <div className="min-h-[96px] space-y-1 p-2.5 text-xs leading-relaxed">
          {content.split("\n").map((line, idx) => {
            if (line.startsWith("## ")) {
              return (
                <p key={idx} className="font-semibold text-neutral-900 dark:text-white">
                  {line.slice(3)}
                </p>
              );
            }
            if (line.startsWith("- ")) {
              return (
                <p key={idx} className="pl-2 text-[11px] text-neutral-600 dark:text-neutral-300">
                  • {line.slice(2).replace(/\*\*/g, "").replace(/`/g, "")}
                </p>
              );
            }
            return (
              <p key={idx} className="text-[11px] text-neutral-600 dark:text-neutral-300">
                {line}
              </p>
            );
          })}
        </div>
      )}

      <div className="flex items-center justify-between border-t border-neutral-200 px-2.5 py-1 font-mono text-[9px] tabular-nums text-neutral-500 dark:border-neutral-800">
        <span>Markdown Safe Render</span>
        <span>
          {wordCount} words · {content.length} chars
        </span>
      </div>
    </div>
  );
}

// ─── 9. THREAD COMMENT RESOLVER ────────────────────────────────────────────────
interface ThreadComment {
  id: string;
  author: string;
  body: string;
  time: string;
}

export function ThreadCommentResolver() {
  const [resolved, setResolved] = useState(false);
  const [likes, setLikes] = useState(3);
  const [liked, setLiked] = useState(false);
  const [reply, setReply] = useState("");
  const [comments, setComments] = useState<ThreadComment[]>([
    {
      id: "c1",
      author: "n.irfan",
      body: "Use content-visibility: auto only below the fold to protect LCP.",
      time: "4m ago",
    },
  ]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reply.trim()) return;
    setComments((prev) => [
      ...prev,
      { id: `c-${Date.now()}`, author: "you", body: reply.trim(), time: "now" },
    ]);
    setReply("");
  };

  return (
    <div className="w-full max-w-sm rounded-xl border border-neutral-200 bg-white p-3.5 text-neutral-900 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100">
      <div className="mb-2 flex items-center justify-between border-b border-neutral-200 pb-2 dark:border-neutral-800">
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-neutral-600 dark:text-neutral-400">
          <MessageSquare aria-hidden="true" className="h-3 w-3" />
          <span>PR #142 · L48</span>
        </span>
        <button
          type="button"
          onClick={() => setResolved((v) => !v)}
          className={`rounded border px-2 py-0.5 font-mono text-[10px] font-semibold ${
            resolved
              ? "border-neutral-900 bg-neutral-900 text-white dark:border-white dark:bg-white dark:text-black"
              : "border-neutral-300 text-neutral-700 hover:bg-neutral-100 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-900"
          }`}
        >
          {resolved ? "Resolved · Reopen" : "Resolve"}
        </button>
      </div>

      <div className="max-h-24 space-y-2 overflow-y-auto pr-0.5">
        {comments.map((c) => (
          <div key={c.id} className="text-[11px] leading-snug">
            <div className="flex items-center justify-between font-mono text-[9px] text-neutral-500">
              <span className="font-semibold text-neutral-800 dark:text-neutral-200">
                @{c.author}
              </span>
              <span>{c.time}</span>
            </div>
            <p className="mt-0.5 text-neutral-600 dark:text-neutral-300">
              {c.body}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-2.5 flex items-center gap-1.5 border-t border-neutral-200 pt-2 dark:border-neutral-800">
        <button
          type="button"
          aria-pressed={liked}
          onClick={() => {
            setLiked((v) => !v);
            setLikes((n) => (liked ? n - 1 : n + 1));
          }}
          className={`inline-flex h-7 items-center gap-1 rounded border px-2 font-mono text-[10px] tabular-nums ${
            liked
              ? "border-neutral-900 bg-neutral-900 text-white dark:border-white dark:bg-white dark:text-black"
              : "border-neutral-300 text-neutral-600 dark:border-neutral-700 dark:text-neutral-400"
          }`}
        >
          <ThumbsUp aria-hidden="true" className="h-3 w-3" />
          <span>{likes}</span>
        </button>
        <form onSubmit={handleSend} className="flex flex-1 gap-1">
          <input
            type="text"
            aria-label="Reply to review thread"
            value={reply}
            onChange={(e) => setReply(e.target.value)}
            placeholder="Write a reply..."
            className="w-full rounded border border-neutral-300 bg-neutral-50 px-2 py-1 text-[11px] text-neutral-900 dark:border-neutral-700 dark:bg-neutral-900 dark:text-white"
          />
          <button
            type="submit"
            aria-label="Send reply"
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded bg-neutral-900 text-white dark:bg-white dark:text-black"
          >
            <Send aria-hidden="true" className="h-3 w-3" />
          </button>
        </form>
      </div>
    </div>
  );
}

// ─── 10. MEETING SLOT SCHEDULER ────────────────────────────────────────────────
const DAYS = [
  { id: "mon", label: "Mon 21" },
  { id: "tue", label: "Tue 22" },
  { id: "wed", label: "Wed 23" },
  { id: "thu", label: "Thu 24" },
];

const SLOTS_BY_TZ: Record<"WIB" | "UTC" | "EST", string[]> = {
  WIB: ["09:30", "11:00", "14:00", "16:30"],
  UTC: ["02:30", "04:00", "07:00", "09:30"],
  EST: ["21:30", "23:00", "02:00", "04:30"],
};

export function MeetingSlotScheduler() {
  const [day, setDay] = useState("mon");
  const [tz, setTz] = useState<"WIB" | "UTC" | "EST">("WIB");
  const [slot, setSlot] = useState<string>("14:00");
  const [booked, setBooked] = useState(false);

  const slots = SLOTS_BY_TZ[tz];
  const activeSlot = slots.includes(slot) ? slot : slots[0];
  const dayLabel = DAYS.find((d) => d.id === day)?.label ?? "Mon 21";

  if (booked) {
    return (
      <div className="w-full max-w-sm rounded-xl border border-neutral-200 bg-white p-4 text-center text-neutral-900 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100">
        <p className="font-mono text-[10px] uppercase tracking-wider text-neutral-500">
          Slot Reserved
        </p>
        <p className="mt-1 text-sm font-semibold">
          {dayLabel} · {activeSlot} {tz}
        </p>
        <p className="mt-0.5 text-[11px] text-neutral-500">
          30 min technical discovery call
        </p>
        <button
          type="button"
          onClick={() => setBooked(false)}
          className="mt-3 rounded-md border border-neutral-300 px-3 py-1 font-mono text-[10px] font-medium hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-900"
        >
          Reschedule
        </button>
      </div>
    );
  }

  return (
    <div className="w-full max-w-sm rounded-xl border border-neutral-200 bg-white p-3.5 text-neutral-900 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100">
      <div className="mb-2.5 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-neutral-600 dark:text-neutral-400">
          <Calendar aria-hidden="true" className="h-3.5 w-3.5" />
          <span>30m Call</span>
        </span>
        <div className="inline-flex rounded border border-neutral-200 bg-neutral-100 p-0.5 font-mono text-[9px] dark:border-neutral-800 dark:bg-neutral-900">
          {(["WIB", "UTC", "EST"] as const).map((zone) => (
            <button
              key={zone}
              type="button"
              onClick={() => setTz(zone)}
              className={`rounded px-1.5 py-0.5 ${
                tz === zone
                  ? "bg-neutral-900 font-semibold text-white dark:bg-white dark:text-black"
                  : "text-neutral-500"
              }`}
            >
              {zone}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-4 gap-1 font-mono text-[10px]">
        {DAYS.map((d) => (
          <button
            key={d.id}
            type="button"
            onClick={() => setDay(d.id)}
            className={`rounded border py-1.5 text-center ${
              day === d.id
                ? "border-neutral-900 bg-neutral-900 font-semibold text-white dark:border-white dark:bg-white dark:text-black"
                : "border-neutral-200 text-neutral-600 hover:border-neutral-400 dark:border-neutral-800 dark:text-neutral-400"
            }`}
          >
            {d.label}
          </button>
        ))}
      </div>

      <div className="mt-2 grid grid-cols-2 gap-1.5 font-mono text-[10px]">
        {slots.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setSlot(s)}
            className={`rounded border py-1.5 tabular-nums ${
              activeSlot === s
                ? "border-neutral-900 bg-neutral-100 font-semibold text-neutral-900 dark:border-white dark:bg-neutral-800 dark:text-white"
                : "border-neutral-200 text-neutral-500 hover:text-neutral-900 dark:border-neutral-800 dark:hover:text-white"
            }`}
          >
            {s} {tz}
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={() => setBooked(true)}
        className="mt-2.5 w-full rounded-md bg-neutral-900 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-wide text-white hover:opacity-90 dark:bg-white dark:text-black"
      >
        Confirm {dayLabel} · {activeSlot}
      </button>
    </div>
  );
}

// ─── 11. TEAM PRESENCE & INVITE BOARD ──────────────────────────────────────────
type PresenceStatus = "Available" | "In Focus" | "In Review" | "Away";

interface MemberRow {
  id: string;
  name: string;
  role: string;
  status: PresenceStatus;
}

const INITIAL_MEMBERS: MemberRow[] = [
  { id: "m1", name: "Nawfal Irfan", role: "Lead Fullstack", status: "In Focus" },
  { id: "m2", name: "Raka Pratama", role: "Systems Eng", status: "Available" },
  { id: "m3", name: "Dina Kusuma", role: "Product Design", status: "In Review" },
];

export function TeamPresenceBoard() {
  const [members, setMembers] = useState<MemberRow[]>(INITIAL_MEMBERS);
  const [myStatus, setMyStatus] = useState<PresenceStatus>("In Focus");
  const [inviteEmail, setInviteEmail] = useState("");

  const handleStatusChange = (status: PresenceStatus) => {
    setMyStatus(status);
    setMembers((prev) =>
      prev.map((m) => (m.id === "m1" ? { ...m, status } : m))
    );
  };

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = inviteEmail.trim();
    if (!cleaned.includes("@")) return;
    setMembers((prev) => [
      ...prev,
      {
        id: `m-${Date.now()}`,
        name: cleaned.split("@")[0],
        role: "Invited",
        status: "Away",
      },
    ]);
    setInviteEmail("");
  };

  return (
    <div className="w-full max-w-sm rounded-xl border border-neutral-200 bg-white p-3.5 text-neutral-900 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100">
      <div className="mb-2 flex items-center justify-between gap-2">
        <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-neutral-600 dark:text-neutral-400">
          Workspace ({members.length})
        </span>
        <select
          aria-label="Set your presence status"
          value={myStatus}
          onChange={(e) => handleStatusChange(e.target.value as PresenceStatus)}
          className="rounded border border-neutral-300 bg-neutral-50 px-1.5 py-0.5 font-mono text-[10px] text-neutral-900 dark:border-neutral-700 dark:bg-neutral-900 dark:text-white"
        >
          {(["Available", "In Focus", "In Review", "Away"] as PresenceStatus[]).map(
            (st) => (
              <option key={st} value={st}>
                You: {st}
              </option>
            )
          )}
        </select>
      </div>

      <ul className="max-h-28 space-y-1.5 overflow-y-auto">
        {members.map((m) => (
          <li
            key={m.id}
            className="flex items-center justify-between rounded-md border border-neutral-200 bg-neutral-50 px-2.5 py-1.5 dark:border-neutral-800 dark:bg-neutral-900/60"
          >
            <div className="min-w-0">
              <p className="truncate text-[11px] font-semibold">{m.name}</p>
              <p className="font-mono text-[9px] text-neutral-500">{m.role}</p>
            </div>
            <span className="shrink-0 rounded border border-neutral-300 bg-white px-1.5 py-0.5 font-mono text-[9px] text-neutral-700 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-300">
              {m.status}
            </span>
          </li>
        ))}
      </ul>

      <form onSubmit={handleInvite} className="mt-2.5 flex gap-1.5">
        <input
          type="email"
          aria-label="Invite teammate email"
          value={inviteEmail}
          onChange={(e) => setInviteEmail(e.target.value)}
          placeholder="dev@company.com"
          className="w-full rounded border border-neutral-300 bg-neutral-50 px-2 py-1 font-mono text-[10px] text-neutral-900 dark:border-neutral-700 dark:bg-neutral-900 dark:text-white"
        />
        <button
          type="submit"
          aria-label="Send workspace invite"
          className="inline-flex shrink-0 items-center gap-1 rounded bg-neutral-900 px-2.5 py-1 font-mono text-[10px] font-semibold text-white dark:bg-white dark:text-black"
        >
          <UserPlus aria-hidden="true" className="h-3 w-3" />
          <span>Invite</span>
        </button>
      </form>
    </div>
  );
}

// ─── 12. NOTIFICATION INBOX CENTER ─────────────────────────────────────────────
interface InboxNotice {
  id: string;
  title: string;
  detail: string;
  unread: boolean;
  time: string;
}

const INITIAL_NOTICES: InboxNotice[] = [
  {
    id: "n1",
    title: "Production deploy succeeded",
    detail: "nawfal.site live in sin1 (184ms)",
    unread: true,
    time: "3m",
  },
  {
    id: "n2",
    title: "New security audit passed",
    detail: "0 high severity vulnerabilities",
    unread: true,
    time: "24m",
  },
  {
    id: "n3",
    title: "Invoice INV-2026-041 paid",
    detail: "Settled via Stripe Instant",
    unread: false,
    time: "2h",
  },
];

export function NotificationInboxCenter() {
  const [filter, setFilter] = useState<"all" | "unread">("all");
  const [items, setItems] = useState<InboxNotice[]>(INITIAL_NOTICES);

  const unreadCount = items.filter((i) => i.unread).length;
  const visible = filter === "unread" ? items.filter((i) => i.unread) : items;

  const markRead = (id: string) => {
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, unread: false } : i))
    );
  };

  const dismiss = (id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  return (
    <div className="w-full max-w-sm rounded-xl border border-neutral-200 bg-white p-3.5 text-neutral-900 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100">
      <div className="mb-2 flex items-center justify-between border-b border-neutral-200 pb-2 dark:border-neutral-800">
        <div className="flex items-center gap-1.5">
          <Bell aria-hidden="true" className="h-3.5 w-3.5 text-neutral-500" />
          {(["all", "unread"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`rounded px-2 py-0.5 font-mono text-[10px] uppercase ${
                filter === tab
                  ? "bg-neutral-900 font-semibold text-white dark:bg-white dark:text-black"
                  : "text-neutral-500"
              }`}
            >
              {tab === "unread" ? `Unread (${unreadCount})` : "All"}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() =>
            setItems((prev) => prev.map((i) => ({ ...i, unread: false })))
          }
          disabled={unreadCount === 0}
          className="inline-flex items-center gap-1 font-mono text-[10px] text-neutral-600 hover:text-neutral-900 disabled:opacity-40 dark:text-neutral-400 dark:hover:text-white"
        >
          <CheckCheck aria-hidden="true" className="h-3 w-3" />
          <span>Read all</span>
        </button>
      </div>

      {visible.length === 0 ? (
        <div className="py-5 text-center">
          <p className="font-mono text-[11px] text-neutral-500">
            Inbox zero. No notifications remaining.
          </p>
          <button
            type="button"
            onClick={() => {
              setItems(INITIAL_NOTICES);
              setFilter("all");
            }}
            className="mt-2 font-mono text-[10px] font-semibold underline underline-offset-2"
          >
            Restore sample alerts
          </button>
        </div>
      ) : (
        <ul className="space-y-1.5">
          {visible.map((item) => (
            <li
              key={item.id}
              className={`flex items-start justify-between gap-2 rounded-md border p-2 ${
                item.unread
                  ? "border-neutral-400 bg-neutral-50 dark:border-neutral-700 dark:bg-neutral-900"
                  : "border-neutral-200 bg-transparent dark:border-neutral-800"
              }`}
            >
              <button
                type="button"
                onClick={() => markRead(item.id)}
                className="min-w-0 flex-1 text-left"
              >
                <p className="truncate text-[11px] font-semibold">
                  {item.title}
                </p>
                <p className="truncate font-mono text-[9px] text-neutral-500">
                  {item.detail} · {item.time}
                </p>
              </button>
              <button
                type="button"
                aria-label={`Dismiss ${item.title}`}
                onClick={() => dismiss(item.id)}
                className="rounded p-0.5 text-neutral-400 hover:text-neutral-900 dark:hover:text-white"
              >
                <X aria-hidden="true" className="h-3 w-3" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

// ─── 13. VALIDATED MULTI-STEP WORKSPACE FORM ───────────────────────────────────
export function StepperCheckoutForm() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [email, setEmail] = useState("dev@nawfal.site");
  const [slug, setSlug] = useState("nawfal-studio");
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const handleNext = () => {
    if (step === 1) {
      if (!email.includes("@") || !email.includes(".")) {
        setError("Enter a valid work email address.");
        return;
      }
      setError(null);
      setStep(2);
    } else if (step === 2) {
      if (!/^[a-z0-9-]{3,}$/.test(slug)) {
        setError("Slug must be 3+ lowercase letters, numbers, or dashes.");
        return;
      }
      setError(null);
      setStep(3);
    } else {
      setDone(true);
    }
  };

  if (done) {
    return (
      <div className="w-full max-w-sm rounded-xl border border-neutral-200 bg-white p-4 text-center text-neutral-900 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100">
        <p className="font-mono text-[10px] uppercase tracking-wider text-neutral-500">
          Workspace Provisioned
        </p>
        <p className="mt-1 font-mono text-xs font-semibold">
          https://{slug}.nawfal.site
        </p>
        <p className="mt-0.5 text-[11px] text-neutral-500">Owner: {email}</p>
        <button
          type="button"
          onClick={() => {
            setDone(false);
            setStep(1);
          }}
          className="mt-3 rounded border border-neutral-300 px-3 py-1 font-mono text-[10px] dark:border-neutral-700"
        >
          Start Over
        </button>
      </div>
    );
  }

  return (
    <div className="w-full max-w-sm rounded-xl border border-neutral-200 bg-white p-3.5 text-neutral-900 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100">
      <div className="mb-3 flex items-center gap-1.5 font-mono text-[9px] uppercase">
        {[
          { n: 1, label: "Account" },
          { n: 2, label: "Slug" },
          { n: 3, label: "Review" },
        ].map((item) => (
          <div
            key={item.n}
            className={`flex-1 rounded border px-2 py-1 text-center ${
              step === item.n
                ? "border-neutral-900 bg-neutral-900 font-semibold text-white dark:border-white dark:bg-white dark:text-black"
                : step > item.n
                  ? "border-neutral-400 text-neutral-800 dark:border-neutral-600 dark:text-neutral-200"
                  : "border-neutral-200 text-neutral-400 dark:border-neutral-800"
            }`}
          >
            {item.n}. {item.label}
          </div>
        ))}
      </div>

      {step === 1 && (
        <div className="space-y-1">
          <label className="block font-mono text-[10px] uppercase text-neutral-500">
            Work Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded border border-neutral-300 bg-neutral-50 px-2.5 py-1.5 font-mono text-xs dark:border-neutral-700 dark:bg-neutral-900"
          />
        </div>
      )}

      {step === 2 && (
        <div className="space-y-1">
          <label className="block font-mono text-[10px] uppercase text-neutral-500">
            Workspace Slug
          </label>
          <input
            type="text"
            value={slug}
            onChange={(e) => setSlug(e.target.value.toLowerCase())}
            className="w-full rounded border border-neutral-300 bg-neutral-50 px-2.5 py-1.5 font-mono text-xs dark:border-neutral-700 dark:bg-neutral-900"
          />
        </div>
      )}

      {step === 3 && (
        <div className="rounded-md border border-neutral-200 bg-neutral-50 p-2.5 font-mono text-[10px] dark:border-neutral-800 dark:bg-neutral-900/60">
          <p>Email: {email}</p>
          <p className="mt-1">Endpoint: {slug}.nawfal.site</p>
        </div>
      )}

      {error && (
        <p className="mt-1.5 font-mono text-[10px] text-red-600 dark:text-red-400">
          {error}
        </p>
      )}

      <div className="mt-3 flex items-center justify-between">
        <button
          type="button"
          disabled={step === 1}
          onClick={() => {
            setError(null);
            setStep((s) => (s === 3 ? 2 : 1));
          }}
          className="rounded border border-neutral-300 px-2.5 py-1 font-mono text-[10px] disabled:opacity-40 dark:border-neutral-700"
        >
          Back
        </button>
        <button
          type="button"
          onClick={handleNext}
          className="rounded bg-neutral-900 px-3 py-1 font-mono text-[10px] font-semibold uppercase text-white dark:bg-white dark:text-black"
        >
          {step === 3 ? "Create Workspace" : "Continue"}
        </button>
      </div>
    </div>
  );
}

// ─── 14. PASSWORD STRENGTH VAULT & GENERATOR ───────────────────────────────────
export function PasswordStrengthVault() {
  const [password, setPassword] = useState("Nwf!2026#EdgeKey");
  const [visible, setVisible] = useState(false);
  const [copied, setCopied] = useState(false);

  const rules = useMemo(
    () => [
      { label: "12+ chars", ok: password.length >= 12 },
      { label: "Uppercase", ok: /[A-Z]/.test(password) },
      { label: "Lowercase", ok: /[a-z]/.test(password) },
      { label: "Number", ok: /[0-9]/.test(password) },
      { label: "Symbol", ok: /[^A-Za-z0-9]/.test(password) },
    ],
    [password]
  );

  const score = rules.filter((r) => r.ok).length;
  const label =
    score >= 5 ? "Strong" : score >= 3 ? "Medium" : score >= 1 ? "Weak" : "Empty";

  const generateStrong = () => {
    const charset =
      "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%^&*";
    const bytes = new Uint32Array(16);
    if (typeof window !== "undefined" && window.crypto?.getRandomValues) {
      window.crypto.getRandomValues(bytes);
    }
    const next = Array.from(bytes, (b) => charset[b % charset.length]).join("");
    setPassword(next);
  };

  const handleCopy = () => {
    if (!password) return;
    navigator.clipboard.writeText(password);
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  };

  return (
    <div className="w-full max-w-sm rounded-xl border border-neutral-200 bg-white p-3.5 text-neutral-900 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100">
      <div className="mb-2 flex items-center justify-between font-mono text-[10px]">
        <span className="inline-flex items-center gap-1 uppercase tracking-wider text-neutral-500">
          <KeyRound aria-hidden="true" className="h-3 w-3" />
          <span>Entropy Vault</span>
        </span>
        <span className="font-semibold text-neutral-900 dark:text-white">
          {label} ({score}/5)
        </span>
      </div>

      <div className="flex items-center gap-1">
        <input
          type={visible ? "text" : "password"}
          aria-label="Password input"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full rounded border border-neutral-300 bg-neutral-50 px-2.5 py-1.5 font-mono text-xs dark:border-neutral-700 dark:bg-neutral-900"
        />
        <button
          type="button"
          aria-label={visible ? "Hide password" : "Show password"}
          onClick={() => setVisible((v) => !v)}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-neutral-300 dark:border-neutral-700"
        >
          {visible ? (
            <EyeOff aria-hidden="true" className="h-3.5 w-3.5" />
          ) : (
            <Eye aria-hidden="true" className="h-3.5 w-3.5" />
          )}
        </button>
        <button
          type="button"
          aria-label="Generate cryptographic password"
          onClick={generateStrong}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-neutral-300 dark:border-neutral-700"
        >
          <RefreshCw aria-hidden="true" className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          aria-label="Copy password"
          onClick={handleCopy}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded bg-neutral-900 text-white dark:bg-white dark:text-black"
        >
          {copied ? (
            <Check aria-hidden="true" className="h-3.5 w-3.5" />
          ) : (
            <Copy aria-hidden="true" className="h-3.5 w-3.5" />
          )}
        </button>
      </div>

      <div className="mt-2.5 grid grid-cols-5 gap-1">
        {[1, 2, 3, 4, 5].map((seg) => (
          <div
            key={seg}
            className={`h-1 rounded-full ${
              score >= seg
                ? "bg-neutral-900 dark:bg-white"
                : "bg-neutral-200 dark:bg-neutral-800"
            }`}
          />
        ))}
      </div>

      <div className="mt-2 flex flex-wrap gap-1 font-mono text-[9px]">
        {rules.map((rule) => (
          <span
            key={rule.label}
            className={`rounded border px-1.5 py-0.5 ${
              rule.ok
                ? "border-neutral-900 bg-neutral-900 text-white dark:border-white dark:bg-white dark:text-black"
                : "border-neutral-200 text-neutral-400 dark:border-neutral-800"
            }`}
          >
            {rule.label}
          </span>
        ))}
      </div>
    </div>
  );
}
