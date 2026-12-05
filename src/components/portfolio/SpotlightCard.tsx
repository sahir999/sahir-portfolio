"use client";

import React from "react";
import Link from "next/link";

/** A glass card with a soft spotlight that follows the pointer. Renders a link when `href` is set. */
export function SpotlightCard({
  children,
  className = "",
  href,
  style,
}: {
  children: React.ReactNode;
  className?: string;
  href?: string;
  style?: React.CSSProperties;
}) {
  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  const cls = `pf-card ${className}`;
  if (href) {
    return (
      <Link href={href} className={cls} style={style} onPointerMove={onMove}>
        {children}
      </Link>
    );
  }
  return (
    <div className={cls} style={style} onPointerMove={onMove}>
      {children}
    </div>
  );
}
