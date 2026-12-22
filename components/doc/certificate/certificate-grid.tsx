"use client";

import React, { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Download,
  ExternalLink,
  Eye,
  FileText,
  Image as ImageIcon,
  LayoutGrid,
  List,
  RotateCcw,
  Search,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import type {
  CertificateCategory,
  CertificateDomain,
  CertificateFormat,
  CertificateItem,
} from "@/lib/certificates";
import { CERTIFICATE_CATEGORIES } from "@/lib/certificates";
import {
  getPdfJs,
  PDFJS_CMAP_URL,
  type PdfJsDocument,
} from "@/lib/pdfjs-loader";
import CertificateThumbnail from "./certificate-thumbnail";
import {
  ScrollRevealGroup,
  Tilt3DSurface,
} from "@/components/motion/kinetic-scroll";

function PdfCanvasViewer({
  file,
  name,
  zoom,
}: {
  file: string;
  name: string;
  zoom: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "error">(
    "loading"
  );
  const [pageNumber, setPageNumber] = useState(1);
  const [numPages, setNumPages] = useState(1);
  const [dimensions, setDimensions] = useState<{
    width: number;
    height: number;
  } | null>(null);

  useEffect(() => {
    setPageNumber(1);
    setNumPages(1);
    setDimensions(null);
  }, [file]);

  useEffect(() => {
    let cancelled = false;
    let pdfDoc: PdfJsDocument | null = null;
    let renderTask: { promise: Promise<void>; cancel?: () => void } | null =
      null;

    setStatus("loading");

    async function renderHighRes() {
      try {
        const pdfjsLib = await getPdfJs();
        if (cancelled) return;

        const loadingTask = pdfjsLib.getDocument({
          url: file,
          cMapUrl: PDFJS_CMAP_URL,
          cMapPacked: true,
        });

        pdfDoc = await loadingTask.promise;
        if (cancelled) {
          pdfDoc.destroy?.();
          return;
        }

        const total = pdfDoc.numPages || 1;
        const safePage = Math.min(pageNumber, total);
        setNumPages(total);

        const page = await pdfDoc.getPage(safePage);
        if (cancelled) {
          pdfDoc.destroy?.();
          return;
        }

        const canvas = canvasRef.current;
        if (!canvas) return;

        const baseViewport = page.getViewport({ scale: 1 });
        const targetCssWidth = Math.min(880, window.innerWidth - 64) * zoom;
        const cssScale = targetCssWidth / baseViewport.width;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        const cssViewport = page.getViewport({ scale: cssScale });
        const pixelViewport = page.getViewport({ scale: cssScale * dpr });

        canvas.width = Math.round(pixelViewport.width);
        canvas.height = Math.round(pixelViewport.height);
        setDimensions({
          width: Math.round(cssViewport.width),
          height: Math.round(cssViewport.height),
        });

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        renderTask = page.render({
          canvasContext: ctx,
          viewport: pixelViewport,
        });
        await renderTask.promise;

        if (!cancelled) {
          setStatus("ready");
        }
      } catch {
        if (!cancelled) {
          setStatus("error");
        }
      } finally {
        pdfDoc?.destroy?.();
      }
    }

    renderHighRes();

    return () => {
      cancelled = true;
      renderTask?.cancel?.();
    };
  }, [file, pageNumber, zoom]);

  return (
    <div className="relative flex min-h-[48dvh] w-full flex-col items-center justify-center p-4 sm:min-h-[60dvh] sm:p-6">
      {status === "loading" && (
        <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 bg-muted/75 px-4 text-center font-mono text-xs text-muted-foreground">
          <span>Rendering document preview...</span>
        </div>
      )}

      {status === "error" ? (
        <div className="flex max-w-md flex-col items-center justify-center rounded-lg border border-border bg-card p-6 text-center">
          <p className="font-sans text-sm font-semibold text-foreground">
            Unable to render inline PDF preview
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
            Open the original archived file directly in a new tab or download a
            local copy to inspect {name}.
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            <a
              href={file}
              target="_blank"
              rel="noopener noreferrer"
              className="kinetic-press inline-flex min-h-[40px] items-center gap-1.5 rounded-md bg-primary px-3.5 py-2 font-mono text-xs font-semibold text-primary-foreground hover:opacity-90"
            >
              <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
              <span>Open PDF</span>
            </a>
            <a
              href={file}
              download
              className="kinetic-press inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-border bg-background px-3.5 py-2 font-mono text-xs text-foreground hover:bg-muted"
            >
              <Download aria-hidden="true" className="h-3.5 w-3.5" />
              <span>Download</span>
            </a>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-3">
          <canvas
            ref={canvasRef}
            aria-label={`Rendered preview of ${name}`}
            style={
              dimensions
                ? {
                    width: `${dimensions.width}px`,
                    height: zoom <= 1 ? "auto" : `${dimensions.height}px`,
                    aspectRatio: `${dimensions.width} / ${dimensions.height}`,
                    maxWidth: zoom <= 1 ? "100%" : "none",
                  }
                : undefined
            }
            className={`rounded border border-border bg-white shadow-sm transition-opacity duration-200 ${
              status === "ready" ? "opacity-100" : "opacity-0"
            }`}
          />

          {numPages > 1 && status === "ready" && (
            <div className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-2 py-1 font-mono text-[11px] text-foreground">
              <button
                type="button"
                onClick={() => setPageNumber((p) => Math.max(1, p - 1))}
                disabled={pageNumber <= 1}
                className="min-h-[32px] rounded px-2 hover:bg-muted disabled:opacity-40"
              >
                Prev Page
              </button>
              <span className="tabular-nums text-muted-foreground">
                Page {pageNumber} / {numPages}
              </span>
              <button
                type="button"
                onClick={() => setPageNumber((p) => Math.min(numPages, p + 1))}
                disabled={pageNumber >= numPages}
                className="min-h-[32px] rounded px-2 hover:bg-muted disabled:opacity-40"
              >
                Next Page
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

interface CertificateGridProps {
  certificates: CertificateItem[];
}

const DOMAINS: readonly ("All" | CertificateDomain)[] = [
  "All",
  "AI & Machine Learning",
  "Cloud & DevOps",
  "Data & Analytics",
  "Web & Software",
  "Cybersecurity",
  "UI/UX & Honors",
] as const;

type FormatFilter = "All" | CertificateFormat;
type ViewMode = "grid" | "list";

export default function CertificateGrid({
  certificates,
}: CertificateGridProps) {
  const [activeCategory, setActiveCategory] = useState<
    "All" | CertificateCategory
  >("All");
  const [activeDomain, setActiveDomain] = useState<"All" | CertificateDomain>(
    "All"
  );
  const [activeFormat, setActiveFormat] = useState<FormatFilter>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");

  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [viewerZoom, setViewerZoom] = useState<number>(1);

  const dialogRef = useRef<HTMLDialogElement>(null);
  const dialogTitleId = useId();
  const domainSelectId = useId();

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: certificates.length };
    for (const cert of certificates) {
      counts[cert.category] = (counts[cert.category] ?? 0) + 1;
    }
    return counts;
  }, [certificates]);

  const formatCounts = useMemo(() => {
    let pdf = 0;
    let png = 0;
    for (const cert of certificates) {
      if (cert.format === "PDF") pdf += 1;
      else png += 1;
    }
    return { pdf, png };
  }, [certificates]);

  const indexMap = useMemo(() => {
    const map = new Map<string, number>();
    certificates.forEach((cert, idx) => {
      map.set(cert.id, idx + 1);
    });
    return map;
  }, [certificates]);

  const hasActiveFilter =
    activeCategory !== "All" ||
    activeDomain !== "All" ||
    activeFormat !== "All" ||
    searchQuery.trim() !== "";

  const filteredCertificates = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return certificates.filter((cert) => {
      if (activeCategory !== "All" && cert.category !== activeCategory) {
        return false;
      }
      if (activeDomain !== "All" && cert.domain !== activeDomain) {
        return false;
      }
      if (activeFormat !== "All" && cert.format !== activeFormat) {
        return false;
      }
      if (q) {
        const hay = `${cert.name} ${cert.issuer} ${cert.category} ${cert.domain} ${cert.distinction ?? ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [certificates, activeCategory, activeDomain, activeFormat, searchQuery]);

  const featuredCertificates = useMemo(
    () => certificates.filter((cert) => cert.featured),
    [certificates]
  );

  const groupedByCategory = useMemo(() => {
    return CERTIFICATE_CATEGORIES.slice(1)
      .map((category) => ({
        category: category as CertificateCategory,
        items: filteredCertificates.filter((c) => c.category === category),
      }))
      .filter((group) => group.items.length > 0);
  }, [filteredCertificates]);

  const selectedCert =
    selectedIndex !== null ? filteredCertificates[selectedIndex] ?? null : null;

  const openInspector = useCallback(
    (cert: CertificateItem) => {
      const idx = filteredCertificates.findIndex((c) => c.id === cert.id);
      if (idx === -1) return;
      setViewerZoom(1);
      setSelectedIndex(idx);
    },
    [filteredCertificates]
  );

  const closeInspector = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog && dialog.open) {
      dialog.close();
    } else {
      setSelectedIndex(null);
    }
  }, []);

  const goNext = useCallback(() => {
    if (filteredCertificates.length <= 1) return;
    setViewerZoom(1);
    setSelectedIndex((prev) =>
      prev === null ? 0 : (prev + 1) % filteredCertificates.length
    );
  }, [filteredCertificates.length]);

  const goPrev = useCallback(() => {
    if (filteredCertificates.length <= 1) return;
    setViewerZoom(1);
    setSelectedIndex((prev) =>
      prev === null
        ? 0
        : (prev - 1 + filteredCertificates.length) % filteredCertificates.length
    );
  }, [filteredCertificates.length]);

  const resetFilters = useCallback(() => {
    setActiveCategory("All");
    setActiveDomain("All");
    setActiveFormat("All");
    setSearchQuery("");
  }, []);

  // Synchronize native <dialog> top-layer modal open/close state
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedIndex !== null) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [selectedIndex]);

  // Native close event & fallback light-dismiss for browsers without `closedby`
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      setSelectedIndex(null);
    };

    dialog.addEventListener("close", handleClose);

    // Progressive enhancement fallback where HTMLDialogElement.prototype.closedBy is unsupported (e.g. Safari)
    const supportsClosedBy =
      typeof HTMLDialogElement !== "undefined" &&
      "closedBy" in HTMLDialogElement.prototype;

    if (supportsClosedBy) {
      return () => {
        dialog.removeEventListener("close", handleClose);
      };
    }

    const isOutside = (e: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      );
    };

    let pressedOutside = false;
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e) && dialog.open) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);

    return () => {
      dialog.removeEventListener("close", handleClose);
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, []);

  // Left / Right keyboard navigation while modal is open
  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        goNext();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [goNext, goPrev, selectedIndex]);

  // Keep selected index valid if list shrinks
  useEffect(() => {
    if (
      selectedIndex !== null &&
      selectedIndex >= filteredCertificates.length
    ) {
      closeInspector();
    }
  }, [closeInspector, filteredCertificates.length, selectedIndex]);

  return (
    <div className="flex w-full flex-col gap-12">
      {/* 1. Featured Distinctions & Competition Awards (Editorial Split) */}
      {!hasActiveFilter && featuredCertificates.length > 0 && (
        <section aria-labelledby="featured-credentials-heading" className="pad-x">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
            <h2
              id="featured-credentials-heading"
              className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground"
            >
              Featured Distinctions &amp; Awards
            </h2>
            <span className="font-mono text-xs tabular-nums text-muted-foreground">
              {String(featuredCertificates.length).padStart(2, "0")} Flagship
              Honors
            </span>
          </div>

          <ScrollRevealGroup className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2 lg:gap-7">
            {featuredCertificates.map((cert, idx) => (
              <div key={cert.id} data-reveal-item className="h-full">
                <Tilt3DSurface className="h-full">
                  <article className="kinetic-card-lift group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card hover:border-foreground/35">
                    <button
                      type="button"
                      onClick={() => openInspector(cert)}
                      aria-label={`Inspect ${cert.name}`}
                      className="block w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
                    >
                      <CertificateThumbnail
                        file={cert.file}
                        name={cert.name}
                        category={cert.category}
                        issuer={cert.issuer}
                        format={cert.format}
                        featured
                      />
                    </button>

                    <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                      <div className="flex flex-col gap-2">
                        <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-muted-foreground">
                          <span className="truncate">
                            {String(idx + 1).padStart(2, "0")} ·{" "}
                            {cert.distinction ?? cert.category}
                          </span>
                          <span className="shrink-0 rounded border border-border bg-background px-2 py-0.5 text-[10px] text-foreground">
                            {cert.category}
                          </span>
                        </div>

                        <h3 className="font-sans text-xl font-semibold leading-snug tracking-[-0.02em] text-foreground sm:text-2xl">
                          {cert.name}
                        </h3>

                        <p className="text-xs leading-relaxed text-muted-foreground">
                          {cert.issuer} · {cert.domain}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 border-t border-border pt-3.5">
                        <button
                          type="button"
                          onClick={() => openInspector(cert)}
                          className="kinetic-press inline-flex min-h-[42px] items-center gap-1.5 rounded-md bg-primary px-4 py-2 font-sans text-xs font-semibold uppercase tracking-wide text-primary-foreground hover:opacity-90"
                        >
                          <Eye aria-hidden="true" className="h-3.5 w-3.5" />
                          <span>Inspect Document</span>
                        </button>
                        <a
                          href={cert.file}
                          download
                          className="kinetic-press inline-flex min-h-[42px] items-center gap-1.5 rounded-md border border-border bg-background px-3.5 py-2 text-xs font-medium text-foreground hover:bg-muted"
                        >
                          <Download aria-hidden="true" className="h-3.5 w-3.5" />
                          <span>Download {cert.format}</span>
                        </a>
                      </div>
                    </div>
                  </article>
                </Tilt3DSurface>
              </div>
            ))}
          </ScrollRevealGroup>
        </section>
      )}

      {/* 2. Interactive Filter, Search & View Workbench */}
      <section aria-label="Credential directory controls" className="pad-x">
        <div className="flex flex-col gap-4 border-y border-border py-5">
          {/* Row A: Issuer Tabs */}
          <div
            role="tablist"
            aria-label="Filter credentials by issuing organization"
            className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0"
          >
            {CERTIFICATE_CATEGORIES.map((category) => {
              const count = categoryCounts[category] ?? 0;
              if (count === 0) return null;
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`kinetic-press inline-flex min-h-[40px] shrink-0 items-center gap-2 rounded-md border px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                    isActive
                      ? "border-primary bg-primary font-semibold text-primary-foreground"
                      : "border-border bg-card text-muted-foreground hover:border-foreground/30 hover:text-foreground"
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`tabular-nums text-[10px] ${
                      isActive
                        ? "text-primary-foreground/80"
                        : "text-muted-foreground"
                    }`}
                  >
                    {String(count).padStart(2, "0")}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Row B: Search + Domain Select + Format Filter + View Switch */}
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-1 flex-col gap-2.5 sm:flex-row sm:items-center">
              {/* Search Box */}
              <div className="relative flex-1 sm:max-w-sm">
                <Search
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                />
                <input
                  type="search"
                  aria-label="Search credentials by title, issuer, or skill"
                  placeholder="Search title, issuer, or skill..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="min-h-[44px] w-full rounded-md border border-border bg-card py-2 pl-9 pr-9 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear search query"
                    className="absolute right-1.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded text-muted-foreground hover:bg-muted hover:text-foreground"
                  >
                    <X aria-hidden="true" className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              {/* Specialization Domain Select */}
              <div className="flex items-center gap-2">
                <label
                  htmlFor={domainSelectId}
                  className="sr-only"
                >
                  Filter by domain
                </label>
                <select
                  id={domainSelectId}
                  value={activeDomain}
                  onChange={(e) =>
                    setActiveDomain(e.target.value as "All" | CertificateDomain)
                  }
                  className="min-h-[44px] w-full rounded-md border border-border bg-card px-3 py-2 font-mono text-xs text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:w-auto"
                >
                  {DOMAINS.map((domain) => (
                    <option key={domain} value={domain}>
                      {domain === "All" ? "All Tracks" : domain}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Right Controls: Format Segmented + View Mode + Counter */}
            <div className="flex flex-wrap items-center gap-2">
              <div
                role="group"
                aria-label="Filter by document format"
                className="inline-flex rounded-md border border-border bg-card p-0.5"
              >
                {(
                  [
                    { id: "All", label: "All" },
                    { id: "PDF", label: `PDF (${formatCounts.pdf})` },
                    { id: "PNG", label: `Badge (${formatCounts.png})` },
                  ] as const
                ).map((item) => {
                  const isActive = activeFormat === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setActiveFormat(item.id)}
                      className={`min-h-[38px] rounded px-2.5 py-1 font-mono text-[11px] tabular-nums transition-colors ${
                        isActive
                          ? "bg-primary font-semibold text-primary-foreground"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>

              <div
                role="group"
                aria-label="Switch credential view layout"
                className="inline-flex rounded-md border border-border bg-card p-0.5"
              >
                <button
                  type="button"
                  aria-pressed={viewMode === "grid"}
                  onClick={() => setViewMode("grid")}
                  className={`inline-flex min-h-[38px] items-center gap-1.5 rounded px-2.5 py-1 font-mono text-[11px] transition-colors ${
                    viewMode === "grid"
                      ? "bg-primary font-semibold text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <LayoutGrid aria-hidden="true" className="h-3.5 w-3.5" />
                  <span>Gallery</span>
                </button>
                <button
                  type="button"
                  aria-pressed={viewMode === "list"}
                  onClick={() => setViewMode("list")}
                  className={`inline-flex min-h-[38px] items-center gap-1.5 rounded px-2.5 py-1 font-mono text-[11px] transition-colors ${
                    viewMode === "list"
                      ? "bg-primary font-semibold text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <List aria-hidden="true" className="h-3.5 w-3.5" />
                  <span>Index</span>
                </button>
              </div>

              <span className="inline-flex min-h-[40px] items-center rounded-md border border-border bg-card px-2.5 font-mono text-xs tabular-nums text-muted-foreground">
                {String(filteredCertificates.length).padStart(2, "0")} /{" "}
                {String(certificates.length).padStart(2, "0")}
              </span>

              {hasActiveFilter && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="kinetic-press inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-border bg-background px-3 font-mono text-[11px] uppercase tracking-wider text-foreground hover:bg-muted"
                >
                  <RotateCcw aria-hidden="true" className="h-3 w-3" />
                  <span>Reset</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Main Archive Output (Empty State / Gallery View / Index View) */}
      <section aria-label="Verified credential archive" className="pad-x">
        {filteredCertificates.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card px-6 py-16 text-center">
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-border bg-background text-muted-foreground">
              <Search aria-hidden="true" className="h-5 w-5" />
            </div>
            <h2 className="font-sans text-base font-semibold text-foreground">
              No matching credentials found
            </h2>
            <p className="mt-1.5 max-w-md text-xs leading-relaxed text-muted-foreground">
              Zero records matched your current filter
              {searchQuery.trim() ? ` for "${searchQuery.trim()}"` : ""}. Reset
              filters to inspect all {certificates.length} verified credentials.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="kinetic-press mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-md bg-primary px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-primary-foreground hover:opacity-90"
            >
              <RotateCcw aria-hidden="true" className="h-3.5 w-3.5" />
              <span>Reset All Filters</span>
            </button>
          </div>
        ) : viewMode === "list" ? (
          /* Editorial Ledger Index View */
          <div className="overflow-hidden rounded-xl border border-border bg-card">
            <div className="hidden grid-cols-[56px_minmax(0,1.8fr)_minmax(0,1.1fr)_120px_148px] items-center gap-4 border-b border-border bg-muted/50 px-4 py-3 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground md:grid">
              <span>No.</span>
              <span>Credential &amp; Track</span>
              <span>Issuing Organization</span>
              <span>Format</span>
              <span className="text-right">Action</span>
            </div>

            <ul className="divide-y divide-border">
              {filteredCertificates.map((cert) => {
                const recordNo = String(indexMap.get(cert.id) ?? 0).padStart(
                  2,
                  "0"
                );
                return (
                  <li
                    key={cert.id}
                    className="grid grid-cols-1 gap-3 px-4 py-4 transition-colors hover:bg-muted/40 md:grid-cols-[56px_minmax(0,1.8fr)_minmax(0,1.1fr)_120px_148px] md:items-center md:gap-4"
                  >
                    <span className="hidden font-mono text-xs tabular-nums text-muted-foreground md:inline">
                      {recordNo}
                    </span>

                    <div className="min-w-0">
                      <div className="mb-1 flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-muted-foreground md:hidden">
                        <span className="tabular-nums">{recordNo}</span>
                        <span>·</span>
                        <span>{cert.category}</span>
                        <span>·</span>
                        <span>{cert.format}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => openInspector(cert)}
                        className="text-left font-sans text-sm font-medium leading-snug text-foreground underline-offset-4 hover:underline"
                      >
                        {cert.name}
                      </button>
                      <p className="mt-0.5 font-mono text-[11px] text-muted-foreground">
                        {cert.domain}
                        {cert.distinction ? ` · ${cert.distinction}` : ""}
                      </p>
                    </div>

                    <div className="min-w-0 text-xs text-muted-foreground">
                      <p className="truncate font-medium text-foreground/90">
                        {cert.issuer}
                      </p>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                        {cert.category}
                      </p>
                    </div>

                    <div className="hidden items-center gap-1.5 font-mono text-[11px] text-muted-foreground md:flex">
                      {cert.format === "PNG" ? (
                        <ImageIcon
                          aria-hidden="true"
                          className="h-3.5 w-3.5 shrink-0"
                        />
                      ) : (
                        <FileText
                          aria-hidden="true"
                          className="h-3.5 w-3.5 shrink-0"
                        />
                      )}
                      <span>{cert.format === "PNG" ? "Badge" : "PDF"}</span>
                    </div>

                    <div className="flex items-center gap-2 md:justify-end">
                      <button
                        type="button"
                        onClick={() => openInspector(cert)}
                        className="kinetic-press inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-md border border-border bg-background px-3 py-1.5 font-mono text-[11px] font-medium text-foreground hover:bg-muted md:flex-none"
                      >
                        <Eye aria-hidden="true" className="h-3.5 w-3.5" />
                        <span>Inspect</span>
                      </button>
                      <a
                        href={cert.file}
                        download
                        aria-label={`Download ${cert.name}`}
                        className="kinetic-press inline-flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-md border border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground"
                      >
                        <Download aria-hidden="true" className="h-4 w-4" />
                      </a>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        ) : !hasActiveFilter ? (
          /* Grouped Gallery View (Default Complete Archive) */
          <div className="flex flex-col gap-14">
            {groupedByCategory.map((group, groupIndex) => (
              <div
                key={group.category}
                className={
                  groupIndex > 0 ? "certificate-section-deferred" : undefined
                }
              >
                <div className="mb-5 flex items-baseline justify-between gap-3 border-b border-border pb-3">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs tabular-nums text-muted-foreground">
                      {String(groupIndex + 1).padStart(2, "0")}
                    </span>
                    <h2 className="font-sans text-xl font-semibold tracking-[-0.02em] text-foreground">
                      {group.category}
                    </h2>
                  </div>
                  <span className="font-mono text-xs tabular-nums text-muted-foreground">
                    {String(group.items.length).padStart(2, "0")}{" "}
                    {group.items.length === 1 ? "Credential" : "Credentials"}
                  </span>
                </div>

                <div className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {group.items.map((cert) => {
                    const recordNo = String(
                      indexMap.get(cert.id) ?? 0
                    ).padStart(2, "0");
                    return (
                      <article
                        key={cert.id}
                        className="kinetic-card-lift group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card hover:border-foreground/35"
                      >
                        <button
                          type="button"
                          onClick={() => openInspector(cert)}
                          aria-label={`Inspect ${cert.name} from ${cert.issuer}`}
                          className="flex h-full w-full flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
                        >
                          <CertificateThumbnail
                            file={cert.file}
                            name={cert.name}
                            category={cert.category}
                            issuer={cert.issuer}
                            format={cert.format}
                          />

                          <div className="flex flex-1 flex-col justify-between gap-2.5 p-3.5">
                            <div>
                              <div className="mb-1.5 flex items-center justify-between gap-2 font-mono text-[10px] text-muted-foreground">
                                <span className="truncate">
                                  {recordNo} · {cert.domain}
                                </span>
                                <span className="shrink-0 uppercase">
                                  {cert.format}
                                </span>
                              </div>
                              <h3 className="line-clamp-2 font-sans text-sm font-medium leading-snug text-foreground">
                                {cert.name}
                              </h3>
                            </div>

                            <div className="flex items-center justify-between gap-2 border-t border-border/70 pt-2 text-[11px] text-muted-foreground">
                              <span className="truncate">{cert.issuer}</span>
                              <ArrowUpRight
                                aria-hidden="true"
                                className="h-3.5 w-3.5 shrink-0 opacity-50 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                              />
                            </div>
                          </div>
                        </button>
                      </article>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Filtered Flat Gallery Grid */
          <div className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredCertificates.map((cert) => {
              const recordNo = String(indexMap.get(cert.id) ?? 0).padStart(
                2,
                "0"
              );
              return (
                <article
                  key={cert.id}
                  className="kinetic-card-lift group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card hover:border-foreground/35"
                >
                  <button
                    type="button"
                    onClick={() => openInspector(cert)}
                    aria-label={`Inspect ${cert.name} from ${cert.issuer}`}
                    className="flex h-full w-full flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
                  >
                    <CertificateThumbnail
                      file={cert.file}
                      name={cert.name}
                      category={cert.category}
                      issuer={cert.issuer}
                      format={cert.format}
                    />

                    <div className="flex flex-1 flex-col justify-between gap-2.5 p-3.5">
                      <div>
                        <div className="mb-1.5 flex items-center justify-between gap-2 font-mono text-[10px] text-muted-foreground">
                          <span className="truncate">
                            {recordNo} · {cert.category}
                          </span>
                          <span className="shrink-0 uppercase">
                            {cert.format}
                          </span>
                        </div>
                        <h3 className="line-clamp-2 font-sans text-sm font-medium leading-snug text-foreground">
                          {cert.name}
                        </h3>
                      </div>

                      <div className="flex items-center justify-between gap-2 border-t border-border/70 pt-2 text-[11px] text-muted-foreground">
                        <span className="truncate">{cert.issuer}</span>
                        <ArrowUpRight
                          aria-hidden="true"
                          className="h-3.5 w-3.5 shrink-0 opacity-50 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                        />
                      </div>
                    </div>
                  </button>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* 4. Native Top-Layer <dialog> Credential Inspector */}
      <dialog
        ref={dialogRef}
        aria-labelledby={dialogTitleId}
        {...({ closedby: "any" } as Record<string, string>)}
        className="certificate-dialog m-auto max-h-[92dvh] w-[min(96vw,1024px)] flex-col overflow-hidden rounded-xl border border-border bg-card p-0 text-foreground shadow-2xl"
      >
        {selectedCert && (
          <>
            {/* Dialog Header */}
            <header className="flex items-start justify-between gap-3 border-b border-border bg-card px-4 py-3.5 sm:items-center sm:px-5">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                  <span>{selectedCert.category}</span>
                  <span>·</span>
                  <span>{selectedCert.domain}</span>
                  <span>·</span>
                  <span>{selectedCert.format}</span>
                </div>
                <h1
                  id={dialogTitleId}
                  className="mt-1 truncate font-sans text-sm font-semibold text-foreground sm:text-base"
                >
                  {selectedCert.name}
                </h1>
                <p className="truncate text-xs text-muted-foreground">
                  {selectedCert.issuer}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-1.5">
                <div className="hidden items-center gap-0.5 rounded-md border border-border bg-background p-0.5 sm:inline-flex">
                  <button
                    type="button"
                    onClick={() =>
                      setViewerZoom((z) => Math.max(0.75, +(z - 0.25).toFixed(2)))
                    }
                    disabled={viewerZoom <= 0.75}
                    aria-label="Zoom out document"
                    className="inline-flex h-8 w-8 items-center justify-center rounded text-muted-foreground hover:bg-muted hover:text-foreground disabled:opacity-40"
                  >
                    <ZoomOut aria-hidden="true" className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewerZoom(1)}
                    aria-label="Reset zoom to 100%"
                    className="min-h-[32px] px-1.5 font-mono text-[11px] tabular-nums text-muted-foreground hover:text-foreground"
                  >
                    {Math.round(viewerZoom * 100)}%
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setViewerZoom((z) => Math.min(1.5, +(z + 0.25).toFixed(2)))
                    }
                    disabled={viewerZoom >= 1.5}
                    aria-label="Zoom in document"
                    className="inline-flex h-8 w-8 items-center justify-center rounded text-muted-foreground hover:bg-muted hover:text-foreground disabled:opacity-40"
                  >
                    <ZoomIn aria-hidden="true" className="h-3.5 w-3.5" />
                  </button>
                </div>
                <a
                  href={selectedCert.file}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open credential in new tab"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground"
                >
                  <ExternalLink aria-hidden="true" className="h-4 w-4" />
                </a>
                <a
                  href={selectedCert.file}
                  download
                  aria-label={`Download ${selectedCert.name}`}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground"
                >
                  <Download aria-hidden="true" className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  autoFocus
                  onClick={closeInspector}
                  aria-label="Close credential inspector"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border bg-background text-foreground hover:bg-muted"
                >
                  <X aria-hidden="true" className="h-4 w-4" />
                </button>
              </div>
            </header>

            {/* Document Stage */}
            <div className="relative flex min-h-[48dvh] flex-1 items-center justify-center overflow-auto bg-muted/60 sm:min-h-[60dvh]">
              {selectedCert.format === "PNG" ? (
                <div className="flex h-full w-full items-center justify-center p-6 sm:p-10">
                  <Image
                    key={selectedCert.file}
                    src={selectedCert.file}
                    alt={selectedCert.name}
                    width={900}
                    height={636}
                    unoptimized
                    style={{
                      transform: `scale(${viewerZoom})`,
                      transformOrigin: "center center",
                    }}
                    className="max-h-[58dvh] w-auto object-contain transition-transform duration-150"
                  />
                </div>
              ) : (
                <PdfCanvasViewer
                  file={selectedCert.file}
                  name={selectedCert.name}
                  zoom={viewerZoom}
                />
              )}
            </div>

            {/* Dialog Footer Navigation */}
            <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-card px-4 py-2.5 sm:px-5">
              <button
                type="button"
                onClick={goPrev}
                disabled={filteredCertificates.length <= 1}
                className="kinetic-press inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-border bg-background px-3 py-1.5 font-mono text-xs text-foreground hover:bg-muted disabled:opacity-40"
              >
                <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
                <span>Previous</span>
              </button>

              <div className="flex items-center gap-3 font-mono text-xs tabular-nums text-muted-foreground">
                <span>
                  {String((selectedIndex ?? 0) + 1).padStart(2, "0")} /{" "}
                  {String(filteredCertificates.length).padStart(2, "0")}
                </span>
                <span className="hidden text-[10px] sm:inline">
                  Keys: ← → · ESC
                </span>
              </div>

              <button
                type="button"
                onClick={goNext}
                disabled={filteredCertificates.length <= 1}
                className="kinetic-press inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-border bg-background px-3 py-1.5 font-mono text-xs text-foreground hover:bg-muted disabled:opacity-40"
              >
                <span>Next</span>
                <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
              </button>
            </footer>
          </>
        )}
      </dialog>
    </div>
  );
}
