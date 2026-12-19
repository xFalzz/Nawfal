"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { Award, CheckCircle2, ShieldCheck } from "lucide-react";

interface CertificateThumbnailProps {
  file: string;
  name: string;
  category?: string;
  issuer?: string;
  color?: string;
}

function isImage(file: string) {
  return /\.(png|jpg|jpeg|webp|svg)$/i.test(file);
}

function getPdfJs(): Promise<any> {
  if (typeof window === "undefined") return Promise.reject("SSR");
  if ((window as any).pdfjsLib) {
    return Promise.resolve((window as any).pdfjsLib);
  }

  return new Promise((resolve, reject) => {
    const existing = document.getElementById("pdfjs-cdn-script");
    if (existing) {
      existing.addEventListener("load", () => resolve((window as any).pdfjsLib));
      existing.addEventListener("error", reject);
      return;
    }

    const script = document.createElement("script");
    script.id = "pdfjs-cdn-script";
    script.src =
      "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js";
    script.onload = () => {
      const pdfjs = (window as any).pdfjsLib;
      if (pdfjs) {
        pdfjs.GlobalWorkerOptions.workerSrc =
          "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
        resolve(pdfjs);
      } else {
        reject(new Error("pdfjsLib not available"));
      }
    };
    script.onerror = reject;
    document.head.appendChild(script);
  });
}

export default function CertificateThumbnail({
  file,
  name,
  category = "Certificate",
  issuer = "",
}: CertificateThumbnailProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [inView, setInView] = useState(false);
  const [rendered, setRendered] = useState(false);
  const [hasError, setHasError] = useState(false);
  const image = isImage(file);

  useEffect(() => {
    if (image) {
      setInView(true);
      return;
    }

    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [image]);

  useEffect(() => {
    if (image || !inView || rendered || hasError) return;

    let isMounted = true;

    async function renderPdf() {
      try {
        const pdfjsLib = await getPdfJs();
        if (!isMounted) return;

        const loadingTask = pdfjsLib.getDocument({
          url: file,
          cMapUrl:
            "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/cmaps/",
          cMapPacked: true,
        });

        const pdf = await loadingTask.promise;
        if (!isMounted) return;

        const page = await pdf.getPage(1);
        if (!isMounted) return;

        const canvas = canvasRef.current;
        if (!canvas) return;

        const baseViewport = page.getViewport({ scale: 1 });
        const scale = 400 / baseViewport.width;
        const viewport = page.getViewport({ scale });

        canvas.width = viewport.width;
        canvas.height = viewport.height;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        await page.render({ canvasContext: ctx, viewport }).promise;
        if (isMounted) setRendered(true);
      } catch {
        if (isMounted) setHasError(true);
      }
    }

    renderPdf();

    return () => {
      isMounted = false;
    };
  }, [file, inView, image, rendered, hasError]);

  return (
    <div
      ref={containerRef}
      className="relative w-full overflow-hidden bg-muted"
      style={{ aspectRatio: "1.414 / 1" }}
    >
      {image ? (
        <Image
          src={file}
          alt={name}
          fill
          className="object-contain p-2.5"
          loading="lazy"
          unoptimized
        />
      ) : (
        <>
          <canvas
            ref={canvasRef}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
              rendered ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
          />

          {!rendered && (
            <div className="absolute inset-0 flex select-none flex-col justify-between bg-background p-3.5">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1 rounded border border-border bg-card px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-foreground">
                  <ShieldCheck aria-hidden="true" className="h-2.5 w-2.5" />
                  {category}
                </span>
                <div className="flex h-6 w-6 items-center justify-center rounded border border-border bg-card text-muted-foreground">
                  <Award aria-hidden="true" className="h-3 w-3" />
                </div>
              </div>

              <div className="my-auto py-1">
                <p className="line-clamp-2 font-display text-[11px] font-bold leading-tight text-foreground">
                  {name}
                </p>
                {issuer && (
                  <p className="mt-1 line-clamp-1 font-mono text-[9px] text-muted-foreground">
                    {issuer}
                  </p>
                )}
              </div>

              <div className="flex items-center justify-between border-t border-border pt-1.5 font-mono text-[9px] text-muted-foreground">
                <span className="inline-flex items-center gap-1 text-foreground">
                  <CheckCircle2 aria-hidden="true" className="h-2.5 w-2.5" />
                  Verified
                </span>
                <span>PDF</span>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
