import type { ReactNode } from "react";

import HeroBackground from "./HeroBackground";

interface HeroProps {
  eyebrow?: string;
  title: string;
  highlight?: string;   // last words rendered with gradient
  description?: string;
  children?: ReactNode;
  compact?: boolean;
}

export default function Hero({
  eyebrow,
  title,
  highlight,
  description,
  children,
  compact = false,
}: HeroProps) {
  return (
    <section
      className="mirai-hero"
      style={compact ? { padding: "5rem 0 4rem" } : undefined}
    >
      <HeroBackground />
      <div className="mirai-hero-grid" />
      <div className="mirai-blob mirai-blob-1" />
      <div className="mirai-blob mirai-blob-2" />

      <div className="container position-relative">
        <div className="text-center mx-auto mirai-fade-up" style={{ maxWidth: 760 }}>
          {eyebrow && <span className="mirai-eyebrow-pill">{eyebrow}</span>}
          <h1 className="mt-3 mb-0">
            {title}
            {highlight && <> <span className="text-gradient">{highlight}</span></>}
          </h1>
          {description && (
            <p className="text-muted-mirai mt-4 fs-5" style={{ maxWidth: 620, marginInline: "auto" }}>
              {description}
            </p>
          )}
          {children && (
            <div className="d-flex flex-wrap justify-content-center gap-3 mt-4">
              {children}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
