"use client";

import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import {
  Check,
  Code,
  Copy,
  Eye,
  Maximize2,
  Moon,
  RotateCcw,
  Sun,
  Terminal,
  X,
} from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import { tsxToHtml, tsxToJsx, tsxToVue } from "@/lib/code-converter";

type CodeFormat = "tsx" | "jsx" | "html" | "vue";
type StageSurface = "auto" | "light" | "dark";

interface ComponentCardProps {
  id: string;
  name: string;
  category: string;
  description: string;
  component: React.ReactNode;
  codeSnippet: string;
  dependencies?: string[];
  isNew?: boolean;
  deferred?: boolean;
}

const FORMAT_LABELS: Record<CodeFormat, string> = {
  tsx: "TSX",
  jsx: "JSX",
  html: "HTML",
  vue: "Vue",
};

const FORMAT_BADGE: Record<CodeFormat, string> = {
  tsx: "React TSX",
  jsx: "React JSX",
  html: "Vanilla HTML",
  vue: "Vue 3 SFC",
};

export function ComponentCard({
  id,
  name,
  category,
  description,
  component,
  codeSnippet,
  isNew = false,
  deferred = false,
}: ComponentCardProps) {
  const [activeTab, setActiveTab] = useState<"preview" | "code">("preview");
  const [codeFormat, setCodeFormat] = useState<CodeFormat>("tsx");
  const [stageSurface, setStageSurface] = useState<StageSurface>("auto");
  const [resetCount, setResetCount] = useState(0);
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedCli, setCopiedCli] = useState(false);
  const [inspectorOpen, setInspectorOpen] = useState(false);

  const dialogRef = useRef<HTMLDialogElement>(null);
  const dialogTitleId = useId();
  const { toast } = useToast();

  const convertedCode = useMemo(
    () => ({
      tsx: codeSnippet,
      jsx: tsxToJsx(codeSnippet),
      html: tsxToHtml(codeSnippet, name),
      vue: tsxToVue(codeSnippet, name),
    }),
    [codeSnippet, name]
  );

  const currentCode = convertedCode[codeFormat];
  const cliCommand = `npx nawfal-ui add ${id}`;

  const handleCopyCode = () => {
    navigator.clipboard.writeText(currentCode);
    setCopiedCode(true);
    toast({
      title: "Code Copied",
      description: `Copied ${name} (${FORMAT_BADGE[codeFormat]}).`,
    });
    setTimeout(() => setCopiedCode(false), 1500);
  };

  const handleCopyCli = () => {
    navigator.clipboard.writeText(cliCommand);
    setCopiedCli(true);
    toast({
      title: "CLI Command Copied",
      description: cliCommand,
    });
    setTimeout(() => setCopiedCli(false), 1500);
  };

  const cycleStageSurface = () => {
    setStageSurface((prev) =>
      prev === "auto" ? "dark" : prev === "dark" ? "light" : "auto"
    );
  };

  const stageClass =
    stageSurface === "dark"
      ? "dark bg-neutral-950 text-white"
      : stageSurface === "light"
        ? "bg-neutral-50 text-neutral-900"
        : "bg-muted/40 text-foreground";

  // Native <dialog> synchronization + fallback light-dismiss
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (inspectorOpen) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [inspectorOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const onClose = () => {
      dialog.returnValue = "";
      setInspectorOpen(false);
    };
    dialog.addEventListener("close", onClose);

    const supportsClosedBy =
      typeof HTMLDialogElement !== "undefined" &&
      "closedBy" in HTMLDialogElement.prototype;

    if (supportsClosedBy) {
      return () => dialog.removeEventListener("close", onClose);
    }

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    let pressedOutside = false;
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e) && dialog.open) dialog.close();
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);

    return () => {
      dialog.removeEventListener("close", onClose);
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, []);

  return (
    <>
      <article
        className={`kinetic-card-lift group relative flex h-full w-full flex-col overflow-hidden rounded-xl border border-border bg-card hover:border-foreground/30 ${
          deferred ? "uikit-card-deferred" : ""
        }`}
      >
        {/* Header Bar */}
        <div className="flex flex-col gap-2 border-b border-border px-3 py-2.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 flex-1 items-center gap-2">
            <h3 className="truncate font-sans text-xs font-semibold text-foreground sm:text-[13px]">
              {name}
            </h3>
            {isNew && (
              <span className="shrink-0 rounded border border-foreground/25 bg-foreground px-1.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider text-background">
                v5.5
              </span>
            )}
          </div>

          <div className="flex shrink-0 items-center justify-between gap-1 sm:justify-end">
            {activeTab === "preview" && (
              <>
                <button
                  type="button"
                  onClick={cycleStageSurface}
                  aria-label={`Switch preview surface (currently ${stageSurface})`}
                  title={`Surface: ${stageSurface}`}
                  className="flex h-7 w-7 items-center justify-center rounded border border-border bg-background text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  {stageSurface === "dark" ? (
                    <Moon aria-hidden="true" className="h-3 w-3" />
                  ) : stageSurface === "light" ? (
                    <Sun aria-hidden="true" className="h-3 w-3" />
                  ) : (
                    <span className="font-mono text-[9px] font-semibold">A</span>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setResetCount((c) => c + 1)}
                  aria-label={`Reset ${name} state`}
                  title="Reset component state"
                  className="flex h-7 w-7 items-center justify-center rounded border border-border bg-background text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  <RotateCcw aria-hidden="true" className="h-3 w-3" />
                </button>
              </>
            )}

            <button
              type="button"
              onClick={() => setInspectorOpen(true)}
              aria-label={`Expand ${name} inspector`}
              title="Inspect fullscreen"
              className="flex h-7 w-7 items-center justify-center rounded border border-border bg-background text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <Maximize2 aria-hidden="true" className="h-3 w-3" />
            </button>

            <div className="flex items-center gap-0.5 rounded border border-border bg-muted p-0.5">
              <button
                type="button"
                aria-pressed={activeTab === "preview"}
                onClick={() => setActiveTab("preview")}
                className={`flex items-center gap-1 rounded px-2 py-1 text-[10px] font-medium transition-colors ${
                  activeTab === "preview"
                    ? "bg-card text-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Eye aria-hidden="true" className="h-3 w-3" />
                <span>Preview</span>
              </button>
              <button
                type="button"
                aria-pressed={activeTab === "code"}
                onClick={() => setActiveTab("code")}
                className={`flex items-center gap-1 rounded px-2 py-1 text-[10px] font-medium transition-colors ${
                  activeTab === "code"
                    ? "bg-card text-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Code aria-hidden="true" className="h-3 w-3" />
                <span>Code</span>
              </button>
            </div>
          </div>
        </div>

        {/* Stage / Code Area */}
        <div className="relative min-h-[196px] w-full flex-1 sm:min-h-[220px]">
          {activeTab === "preview" ? (
            <div
              key={resetCount}
              className={`flex min-h-[196px] w-full items-center justify-center p-4 transition-colors sm:min-h-[220px] sm:p-5 ${stageClass}`}
            >
              {component}
            </div>
          ) : (
            <div className="flex h-full min-h-[196px] w-full flex-col sm:min-h-[220px]">
              <div className="flex items-center justify-between border-b border-neutral-800 bg-neutral-900 px-3 py-1.5">
                <div className="flex items-center gap-0.5 rounded border border-neutral-700 bg-neutral-800 p-0.5">
                  {(["tsx", "jsx", "html", "vue"] as CodeFormat[]).map((fmt) => (
                    <button
                      key={fmt}
                      type="button"
                      onClick={() => setCodeFormat(fmt)}
                      className={`rounded px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wide transition-colors ${
                        codeFormat === fmt
                          ? "bg-white text-black"
                          : "text-neutral-400 hover:text-white"
                      }`}
                    >
                      {FORMAT_LABELS[fmt]}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={handleCopyCode}
                  className="inline-flex items-center gap-1 rounded border border-neutral-700 bg-neutral-800 px-2 py-1 font-mono text-[10px] font-medium text-neutral-200 transition-colors hover:bg-neutral-700"
                >
                  {copiedCode ? (
                    <Check aria-hidden="true" className="h-3 w-3" />
                  ) : (
                    <Copy aria-hidden="true" className="h-3 w-3" />
                  )}
                  <span>{copiedCode ? "Copied" : "Copy"}</span>
                </button>
              </div>

              <div className="max-h-[280px] flex-1 overflow-auto bg-neutral-950 p-3.5 font-mono text-[11px] text-neutral-200 dark:bg-black">
                <pre className="whitespace-pre-wrap leading-relaxed">
                  <code>{currentCode}</code>
                </pre>
              </div>
            </div>
          )}
        </div>

        {/* Footer with Description & 1-Click CLI Copy */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-muted/35 px-3 py-2">
          <div className="min-w-0 flex-1">
            <p className="truncate text-[11px] text-muted-foreground">
              {description}
            </p>
            <p className="mt-0.5 truncate font-mono text-[9px] uppercase tracking-wider text-muted-foreground/80">
              {category}
            </p>
          </div>

          <button
            type="button"
            onClick={handleCopyCli}
            aria-label={`Copy CLI install command: ${cliCommand}`}
            title={cliCommand}
            className="kinetic-press inline-flex shrink-0 items-center gap-1.5 rounded border border-border bg-background px-2 py-1 font-mono text-[10px] text-foreground hover:bg-muted"
          >
            {copiedCli ? (
              <Check aria-hidden="true" className="h-3 w-3" />
            ) : (
              <Terminal aria-hidden="true" className="h-3 w-3 text-muted-foreground" />
            )}
            <span>{copiedCli ? "Copied" : "CLI"}</span>
          </button>
        </div>
      </article>

      {/* Native <dialog> Fullscreen Component Inspector */}
      <dialog
        ref={dialogRef}
        aria-labelledby={dialogTitleId}
        {...({ closedby: "any" } as Record<string, string>)}
        className="uikit-dialog m-auto max-h-[90dvh] w-[min(95vw,920px)] flex-col overflow-hidden rounded-xl border border-border bg-card p-0 text-foreground shadow-2xl"
      >
        {inspectorOpen && (
          <>
            <header className="flex items-start justify-between gap-3 border-b border-border px-5 py-3.5">
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                  {category} · {id}
                </p>
                <h1
                  id={dialogTitleId}
                  className="mt-0.5 font-sans text-base font-semibold text-foreground"
                >
                  {name}
                </h1>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {description}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleCopyCli}
                  className="inline-flex h-9 items-center gap-1.5 rounded-md border border-border bg-background px-3 font-mono text-[11px] text-foreground hover:bg-muted"
                >
                  {copiedCli ? (
                    <Check aria-hidden="true" className="h-3.5 w-3.5" />
                  ) : (
                    <Terminal aria-hidden="true" className="h-3.5 w-3.5" />
                  )}
                  <span className="hidden sm:inline">{cliCommand}</span>
                  <span className="sm:hidden">CLI</span>
                </button>
                <button
                  type="button"
                  autoFocus
                  onClick={() => setInspectorOpen(false)}
                  aria-label="Close component inspector"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-background text-foreground hover:bg-muted"
                >
                  <X aria-hidden="true" className="h-4 w-4" />
                </button>
              </div>
            </header>

            <div className="grid flex-1 grid-cols-1 divide-y divide-border overflow-auto lg:grid-cols-2 lg:divide-x lg:divide-y-0">
              <div
                key={`modal-${resetCount}`}
                className={`flex min-h-[280px] flex-col items-center justify-center p-6 ${stageClass}`}
              >
                {component}
              </div>

              <div className="flex flex-col bg-neutral-950 text-neutral-200">
                <div className="flex items-center justify-between border-b border-neutral-800 bg-neutral-900 px-3 py-2">
                  <div className="flex items-center gap-1">
                    {(["tsx", "jsx", "html", "vue"] as CodeFormat[]).map((fmt) => (
                      <button
                        key={fmt}
                        type="button"
                        onClick={() => setCodeFormat(fmt)}
                        className={`rounded px-2 py-1 font-mono text-[10px] font-bold uppercase ${
                          codeFormat === fmt
                            ? "bg-white text-black"
                            : "text-neutral-400 hover:text-white"
                        }`}
                      >
                        {FORMAT_LABELS[fmt]}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyCode}
                    className="inline-flex items-center gap-1.5 rounded border border-neutral-700 bg-neutral-800 px-2.5 py-1 font-mono text-[10px] text-white hover:bg-neutral-700"
                  >
                    {copiedCode ? (
                      <Check aria-hidden="true" className="h-3 w-3" />
                    ) : (
                      <Copy aria-hidden="true" className="h-3 w-3" />
                    )}
                    <span>{copiedCode ? "Copied" : FORMAT_BADGE[codeFormat]}</span>
                  </button>
                </div>
                <pre className="flex-1 overflow-auto p-4 font-mono text-[11px] leading-relaxed whitespace-pre-wrap">
                  <code>{currentCode}</code>
                </pre>
              </div>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
