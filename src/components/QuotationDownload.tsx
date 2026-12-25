"use client";

import { useEffect, useRef, useState } from "react";
import type { MouseEvent } from "react";

const pdfUrl = "/documents/quotation.pdf";
const filename = "quotation.pdf";

const feedback = {
  idle: { label: "Download PDF", announcement: "" },
  loading: { label: "Preparing PDF…", announcement: "Preparing the quotation PDF." },
  started: { label: "Download started", announcement: "Download started. Check your browser’s downloads." },
  error: { label: "Retry download", announcement: "Couldn’t download the PDF. Please try again." },
} as const;

type Status = keyof typeof feedback;

export default function QuotationDownload() {
  const [status, setStatus] = useState<Status>("idle");
  const inFlight = useRef(false);

  useEffect(() => {
    if (status !== "started") return;
    const reset = window.setTimeout(() => setStatus("idle"), 4500);
    return () => window.clearTimeout(reset);
  }, [status]);

  async function downloadPdf(event: MouseEvent<HTMLAnchorElement>) {
    if (inFlight.current) {
      event.preventDefault();
      return;
    }
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    inFlight.current = true;
    setStatus("loading");

    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 20_000);
    try {
      const response = await fetch(pdfUrl, { signal: controller.signal });
      if (!response.ok) throw new Error("PDF request failed");
      const file = await response.blob();
      if (file.type !== "application/pdf" || file.size === 0) throw new Error("Invalid PDF response");

      const objectUrl = URL.createObjectURL(file);
      const link = document.createElement("a");
      link.href = objectUrl;
      link.download = filename;
      document.body.append(link);
      try {
        link.click();
      } finally {
        link.remove();
        // Give the browser time to read the blob before releasing it.
        window.setTimeout(() => URL.revokeObjectURL(objectUrl), 60_000);
      }
      setStatus("started");
    } catch {
      setStatus("error");
    } finally {
      window.clearTimeout(timeout);
      inFlight.current = false;
    }
  }

  const { label, announcement } = feedback[status];
  return (
    <>
      <a className="quotation-download" href={pdfUrl} download={filename} onClick={downloadPdf} aria-disabled={status === "loading" ? true : undefined}>
        <svg className={status === "loading" ? "quotation-download-spinner" : undefined} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          {status === "loading" ? (
            <><circle cx="12" cy="12" r="9" opacity=".3" /><path d="M12 3a9 9 0 0 1 9 9" /></>
          ) : status === "started" ? (
            <path d="m5 12 4 4L19 6" />
          ) : (
            <path d="M12 3v12m-5-5 5 5 5-5M5 16v4h14v-4" />
          )}
        </svg>
        <span>{label}</span>
      </a>
      <span className="sr-only" role="status">{announcement}</span>
    </>
  );
}
