"use client";

import Image from "next/image";
import { useId, useRef, useState } from "react";
import type { ProductImage } from "@/data/products";

function PhotoFrame({ src, alt, eager = false }: Pick<ProductImage, "src" | "alt"> & { eager?: boolean }) {
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  return (
    <div className="photo-frame" aria-busy={status === "loading"}>
      {status !== "ready" && <span className="photo-status" role="status">{status === "error" ? "Photo unavailable" : "Loading photo…"}</span>}
      {status !== "error" && (
        <Image
          unoptimized
          fill
          src={src}
          alt={alt}
          loading={eager ? "eager" : "lazy"}
          className={status === "ready" ? "photo-ready" : "photo-loading"}
          onLoad={() => setStatus("ready")}
          onError={() => setStatus("error")}
        />
      )}
    </div>
  );
}

export default function ProductPhoto({ image, name, eager }: { image: ProductImage; name: string; eager: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const titleId = useId();

  function enlarge() {
    dialog.current?.showModal();
    setOpen(true);
  }

  return (
    <>
      <button className="photo-trigger" type="button" onClick={enlarge} aria-haspopup="dialog" aria-label={`Enlarge photo: ${name}`}>
        <PhotoFrame src={image.src} alt={image.alt} eager={eager} />
        <span className="photo-zoom" aria-hidden="true">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
            <path d="M8 4H4v4m12-4h4v4M4 16v4h4m12-4v4h-4" />
          </svg>
        </span>
      </button>
      <dialog
        className="photo-dialog"
        ref={dialog}
        aria-labelledby={titleId}
        onClose={() => setOpen(false)}
        onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close(); }}
      >
        <div className="photo-dialog-content">
          <div className="photo-dialog-heading">
            <h3 id={titleId}>{name}</h3>
            <button className="photo-close" type="button" onClick={() => dialog.current?.close()} aria-label="Close photo">×</button>
          </div>
          {open && <PhotoFrame src={image.enlargedSrc ?? image.src} alt={image.alt} eager />}
          <p>Illustrative service reference</p>
        </div>
      </dialog>
    </>
  );
}
