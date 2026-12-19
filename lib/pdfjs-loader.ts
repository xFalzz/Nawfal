export interface PdfJsViewport {
  width: number;
  height: number;
}

export interface PdfJsPage {
  getViewport: (params: { scale: number }) => PdfJsViewport;
  render: (params: {
    canvasContext: CanvasRenderingContext2D;
    viewport: PdfJsViewport;
  }) => { promise: Promise<void>; cancel?: () => void };
}

export interface PdfJsDocument {
  numPages: number;
  getPage: (pageNumber: number) => Promise<PdfJsPage>;
  destroy?: () => Promise<void> | void;
}

export interface PdfJsLib {
  GlobalWorkerOptions: { workerSrc: string };
  getDocument: (params: {
    url: string;
    cMapUrl: string;
    cMapPacked: boolean;
  }) => { promise: Promise<PdfJsDocument>; destroy?: () => void };
}

const PDFJS_VERSION = "3.11.174";
export const PDFJS_CMAP_URL = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${PDFJS_VERSION}/cmaps/`;

let pdfJsSingleton: Promise<PdfJsLib> | null = null;

export function getPdfJs(): Promise<PdfJsLib> {
  if (typeof window === "undefined") {
    return Promise.reject(new Error("SSR"));
  }

  const win = window as unknown as { pdfjsLib?: PdfJsLib };
  if (win.pdfjsLib) {
    return Promise.resolve(win.pdfjsLib);
  }

  if (pdfJsSingleton) {
    return pdfJsSingleton;
  }

  pdfJsSingleton = new Promise<PdfJsLib>((resolve, reject) => {
    const existing = document.getElementById(
      "pdfjs-cdn-script"
    ) as HTMLScriptElement | null;

    const handleReady = () => {
      const pdfjs = (window as unknown as { pdfjsLib?: PdfJsLib }).pdfjsLib;
      if (pdfjs) {
        pdfjs.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${PDFJS_VERSION}/pdf.worker.min.js`;
        resolve(pdfjs);
      } else {
        pdfJsSingleton = null;
        reject(new Error("pdfjsLib unavailable"));
      }
    };

    const handleError = () => {
      pdfJsSingleton = null;
      reject(new Error("Failed to load PDF.js"));
    };

    if (existing) {
      if ((window as unknown as { pdfjsLib?: PdfJsLib }).pdfjsLib) {
        handleReady();
        return;
      }
      existing.addEventListener("load", handleReady, { once: true });
      existing.addEventListener("error", handleError, { once: true });
      return;
    }

    const script = document.createElement("script");
    script.id = "pdfjs-cdn-script";
    script.src = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${PDFJS_VERSION}/pdf.min.js`;
    script.async = true;
    script.onload = handleReady;
    script.onerror = handleError;
    document.head.appendChild(script);
  });

  return pdfJsSingleton;
}
