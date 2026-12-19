"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import type { CertificateFormat } from "@/lib/certificates";
import {
  getPdfJs,
  PDFJS_CMAP_URL,
  type PdfJsDocument,
} from "@/lib/pdfjs-loader";

interface CertificateThumbnailProps {
  file: string;
  name: string;
  category: string;
  issuer: string;
  format: CertificateFormat;
  featured?: boolean;
}

export default function CertificateThumbnail({
  file,
  name,
  category,
  issuer,
  format,
  featured = false,
}: CertificateThumbnailProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isImage = format === "PNG";

  const [inView, setInView] = useState(featured || isImage);
  const [rendered, setRendered] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    if (isImage || featured || inView) return;

    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "240px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [featured, inView, isImage]);

  useEffect(() => {
    if (isImage || !inView || rendered || hasError) return;

    let cancelled = false;
    let pdfDoc: PdfJsDocument | null = null;

    async function renderPdfPreview() {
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

        const page = await pdfDoc.getPage(1);
        if (cancelled) {
          pdfDoc.destroy?.();
          return;
        }

        const canvas = canvasRef.current;
        if (!canvas) return;

        const baseViewport = page.getViewport({ scale: 1 });
        const targetWidth = featured ? 720 : 480;
        const scale = Math.min(2.2, targetWidth / baseViewport.width);
        const viewport = page.getViewport({ scale });

        canvas.width = Math.round(viewport.width);
        canvas.height = Math.round(viewport.height);

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        await page.render({ canvasContext: ctx, viewport }).promise;
        if (!cancelled) {
          setRendered(true);
        }
      } catch {
        if (!cancelled) {
          setHasError(true);
        }
      } finally {
        pdfDoc?.destroy?.();
      }
    }

    renderPdfPreview();

    return () => {
      cancelled = true;
    };
  }, [featured, file, hasError, inView, isImage, rendered]);

  return (
    <div
      ref={containerRef}
      className="relative w-full overflow-hidden border-b border-border bg-muted/60"
      style={{ aspectRatio: "1.414 / 1" }}
    >
      {isImage ? (
        <div className="relative flex h-full w-full items-center justify-center bg-neutral-100/90 p-5 dark:bg-neutral-900/90">
          <Image
            src={file}
            alt={name}
            width={420}
            height={297}
            priority={featured}
            loading={featured ? "eager" : "lazy"}
            unoptimized
            className="h-full w-full object-contain transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          />
        </div>
      ) : (
        <>
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className={`absolute inset-0 h-full w-full object-cover transition-all duration-300 ease-out group-hover:scale-[1.02] ${
              rendered ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
          />

          {!rendered && (
            <div className="absolute inset-0 flex select-none flex-col justify-between bg-card p-3.5 sm:p-4">
              <div className="flex items-center justify-between gap-2 border-b border-border/80 pb-2 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                <span className="truncate">{category}</span>
                <span className="shrink-0">PDF</span>
              </div>

              <div className="my-auto py-2">
                <p
                  className={`line-clamp-2 font-sans font-semibold leading-snug text-foreground ${
                    featured ? "text-sm sm:text-base" : "text-xs"
                  }`}
                >
                  {name}
                </p>
                <p className="mt-1 line-clamp-1 font-sans text-[11px] text-muted-foreground">
                  {issuer}
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-border/80 pt-2 font-mono text-[10px] text-muted-foreground">
                <span>
                  {hasError
                    ? "Open document to inspect"
                    : inView
                      ? "Rendering preview..."
                      : "Verified document"}
                </span>
                <span className="tabular-nums">A4</span>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
