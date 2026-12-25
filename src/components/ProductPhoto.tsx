"use client";

import Image from "next/image";
import { useState } from "react";
import type { ProductImage } from "@/data/products";

export default function ProductPhoto({ image, eager }: { image: ProductImage; eager: boolean }) {
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  return (
    <div className="photo-frame" aria-busy={status === "loading"}>
      {status !== "ready" && <span className="photo-status" role="status">{status === "error" ? "Photo unavailable" : "Loading photo…"}</span>}
      {status !== "error" && (
        <Image
          unoptimized
          fill
          src={image.src}
          alt={image.alt}
          loading={eager ? "eager" : "lazy"}
          className={status === "ready" ? undefined : "photo-loading"}
          onLoad={() => setStatus("ready")}
          onError={() => setStatus("error")}
        />
      )}
    </div>
  );
}
