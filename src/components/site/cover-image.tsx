"use client";

import Image from "next/image";
import { useState } from "react";

export function CoverImage({
  src,
  alt,
  sizes,
  priority,
  className,
}: {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div className="absolute inset-0 bg-[#161616]" aria-hidden>
        <div className="absolute inset-0 bg-gradient-to-br from-saffron/25 via-transparent to-[#1a1a1a]" />
      </div>
    );
  }
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      className={className ?? "object-cover"}
      onError={() => setFailed(true)}
    />
  );
}
