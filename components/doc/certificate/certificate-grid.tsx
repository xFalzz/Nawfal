"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  Download,
  FileText,
  Search,
  X,
} from "lucide-react";
import CertificateThumbnail from "./certificate-thumbnail";

function isImage(file: string) {
  return /\.(png|jpg|jpeg|webp|svg)$/i.test(file);
}

type Certificate = {
  name: string;
  issuer: string;
  file: string;
  category: string;
  color: string;
};

interface CertificateGridProps {
  certificates: Certificate[];
  categories: string[];
  categoryColors: Record<string, string>;
}

export default function CertificateGrid({
  certificates,
  categories,
}: CertificateGridProps) {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selected, setSelected] = useState<Certificate | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number>(0);

  const filteredCerts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return certificates.filter((cert) => {
      const catOk = activeCategory === "All" || cert.category === activeCategory;
      const queryOk =
        !q ||
        cert.name.toLowerCase().includes(q) ||
        cert.issuer.toLowerCase().includes(q) ||
        cert.category.toLowerCase().includes(q);
      return catOk && queryOk;
    });
  }, [certificates, activeCategory, searchQuery]);

  const visibleCategories = useMemo(() => {
    if (activeCategory !== "All") return [activeCategory];
    return categories.slice(1).filter((cat) =>
      filteredCerts.some((c) => c.category === cat)
    );
  }, [activeCategory, categories, filteredCerts]);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelected(null);
      } else if (e.key === "ArrowRight") {
        setSelectedIndex((prev) => {
          const next = (prev + 1) % filteredCerts.length;
          setSelected(filteredCerts[next]);
          return next;
        });
      } else if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) => {
          const next = (prev - 1 + filteredCerts.length) % filteredCerts.length;
          setSelected(filteredCerts[next]);
          return next;
        });
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected, filteredCerts]);

  function openModal(cert: Certificate) {
    const idx = filteredCerts.findIndex((c) => c.file === cert.file);
    setSelected(cert);
    setSelectedIndex(idx >= 0 ? idx : 0);
  }

  function closeModal() {
    setSelected(null);
  }

  function goNext() {
    if (!filteredCerts.length) return;
    const next = (selectedIndex + 1) % filteredCerts.length;
    setSelected(filteredCerts[next]);
    setSelectedIndex(next);
  }

  function goPrev() {
    if (!filteredCerts.length) return;
    const prev = (selectedIndex - 1 + filteredCerts.length) % filteredCerts.length;
    setSelected(filteredCerts[prev]);
    setSelectedIndex(prev);
  }

  return (
    <>
      {/* Strict Monochrome Filter & Search Bar */}
      <div className="mb-10 flex flex-col gap-4 border-b border-border pb-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="relative w-full md:w-80">
            <Search
              aria-hidden="true"
              className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground"
            />
            <input
              type="search"
              aria-label="Search certificates by title or issuer"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search issuer, skill, or title..."
              className="min-h-[42px] w-full rounded-md border border-border bg-card py-2 pl-9 pr-3 font-mono text-xs text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>
          <span className="font-mono text-xs tabular-nums uppercase tracking-wider text-muted-foreground">
            Showing {filteredCerts.length} of {certificates.length} records
          </span>
        </div>

        <div
          role="tablist"
          aria-label="Filter certificates by issuer"
          className="flex flex-wrap gap-1.5"
        >
          {categories.map((cat) => {
            const count =
              cat === "All"
                ? certificates.length
                : certificates.filter((c) => c.category === cat).length;
            if (count === 0) return null;
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(cat)}
                className={`kinetic-press inline-flex min-h-[36px] items-center gap-1.5 rounded-md border px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                  isActive
                    ? "border-primary bg-primary font-semibold text-primary-foreground"
                    : "border-border bg-card text-muted-foreground hover:border-foreground/30 hover:text-foreground"
                }`}
              >
                <span>{cat}</span>
                <span className="tabular-nums opacity-75">({count})</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Grouped Grids */}
      {visibleCategories.length > 0 ? (
        visibleCategories.map((cat, groupIdx) => {
          const items = filteredCerts.filter((c) => c.category === cat);
          if (items.length === 0) return null;
          return (
            <div
              key={cat}
              className="mb-14"
              style={{
                contentVisibility: "auto",
                containIntrinsicSize: "0 520px",
              }}
            >
              <div className="mb-5 flex items-baseline justify-between border-b border-border pb-3">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs tabular-nums text-muted-foreground">
                    {String(groupIdx + 1).padStart(2, "0")}
                  </span>
                  <h2 className="font-display text-xl font-bold uppercase tracking-tight text-foreground sm:text-2xl">
                    {cat}
                  </h2>
                </div>
                <span className="font-mono text-xs tabular-nums text-muted-foreground">
                  {items.length} {items.length === 1 ? "record" : "records"}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 xs:grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
                {items.map((cert, i) => (
                  <button
                    key={`${cert.file}-${i}`}
                    type="button"
                    onClick={() => openModal(cert)}
                    className="kinetic-view-card kinetic-card-lift group flex flex-col overflow-hidden rounded-xl border border-border bg-card text-left hover:border-foreground/30"
                  >
                    <CertificateThumbnail
                      file={cert.file}
                      name={cert.name}
                      category={cert.category}
                      issuer={cert.issuer}
                      color={cert.color}
                    />

                    <div className="flex w-full items-start justify-between gap-x-2 border-t border-border p-3.5">
                      <div className="min-w-0 flex-1">
                        <p className="line-clamp-2 font-display text-xs font-semibold leading-snug text-foreground">
                          {cert.name}
                        </p>
                        <p className="mt-1 truncate font-mono text-[10px] text-muted-foreground">
                          {cert.issuer}
                        </p>
                      </div>
                      <FileText
                        aria-hidden="true"
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground transition-colors group-hover:text-foreground"
                      />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          );
        })
      ) : (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card py-16 text-center">
          <p className="font-display text-sm font-semibold text-foreground">
            No matching certificates found
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Try clearing your search or switching back to All categories.
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveCategory("All");
              setSearchQuery("");
            }}
            className="kinetic-press mt-4 min-h-[40px] rounded-md border border-border bg-background px-4 py-2 font-mono text-xs uppercase tracking-wider text-foreground hover:bg-muted"
          >
            Reset Filters
          </button>
        </div>
      )}

      {/* Keyboard-Accessible Strict Monochrome Modal Viewer */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.name}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
          onClick={closeModal}
        >
          <div className="absolute inset-0 bg-background/85 backdrop-blur-sm" />

          <div
            className="relative z-10 flex w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-border bg-card shadow-2xl"
            style={{ maxHeight: "90vh" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-x-3 border-b border-border bg-card px-4 py-3.5">
              <div className="min-w-0 flex-1">
                <p className="truncate font-display text-sm font-bold text-foreground">
                  {selected.name}
                </p>
                <p className="font-mono text-[11px] text-muted-foreground">
                  {selected.issuer} · {selected.category}
                </p>
              </div>

              <div className="flex items-center gap-1.5">
                <a
                  href={selected.file}
                  download
                  aria-label={`Download ${selected.name}`}
                  className="kinetic-press flex h-9 w-9 items-center justify-center rounded-md border border-border bg-background text-foreground hover:bg-muted"
                  onClick={(e) => e.stopPropagation()}
                >
                  <Download aria-hidden="true" className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={closeModal}
                  aria-label="Close certificate preview"
                  className="kinetic-press flex h-9 w-9 items-center justify-center rounded-md border border-border bg-background text-foreground hover:bg-muted"
                >
                  <X aria-hidden="true" className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="relative flex min-h-[45vh] flex-1 items-center justify-center bg-muted sm:min-h-[55vh] md:min-h-[62vh]">
              {isImage(selected.file) ? (
                <div className="relative min-h-[45vh] w-full sm:min-h-[55vh] md:min-h-[62vh]">
                  <Image
                    key={selected.file}
                    src={selected.file}
                    alt={selected.name}
                    fill
                    className="object-contain p-4"
                    unoptimized
                  />
                </div>
              ) : (
                <iframe
                  key={selected.file}
                  src={`${selected.file}#toolbar=0&navpanes=0&view=FitH`}
                  title={selected.name}
                  className="h-full min-h-[45vh] w-full border-0 sm:min-h-[55vh] md:min-h-[62vh]"
                  scrolling="auto"
                />
              )}
            </div>

            <div className="flex items-center justify-between border-t border-border bg-card px-4 py-2.5">
              <button
                type="button"
                onClick={goPrev}
                className="kinetic-press inline-flex min-h-[38px] items-center gap-1 rounded-md border border-border bg-background px-3 py-1.5 font-mono text-xs text-foreground hover:bg-muted"
              >
                <ChevronLeft aria-hidden="true" className="h-3.5 w-3.5" />
                <span>Prev</span>
              </button>

              <span className="font-mono text-xs tabular-nums text-muted-foreground">
                {String(selectedIndex + 1).padStart(2, "0")} /{" "}
                {String(filteredCerts.length).padStart(2, "0")}
              </span>

              <button
                type="button"
                onClick={goNext}
                className="kinetic-press inline-flex min-h-[38px] items-center gap-1 rounded-md border border-border bg-background px-3 py-1.5 font-mono text-xs text-foreground hover:bg-muted"
              >
                <span>Next</span>
                <ChevronRight aria-hidden="true" className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
