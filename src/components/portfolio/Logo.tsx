import React from "react";

const GLYPH =
  "M177.66 349.04C224.12 349.04 251.7 327.63 251.7 291.33C251.7 263.5 234.4 247.65 194.47 239.67L178.62 236.52C158.06 232.29 149.47 226.84 149.47 217.04C149.47 205.79 160.96 197.92 177.41 197.92C194.59 197.92 206.09 207.12 207.3 222H247.59C246.5 185.1 220 162.96 176.81 162.96C134.46 162.96 105.91 185.58 105.91 219.1C105.91 245.35 123.94 262.78 159.14 270.03L177.66 273.79C199.31 278.26 208.63 284.19 208.63 294.48C208.63 306.33 196.41 314.08 178.02 314.08C157.21 314.08 144.5 303.91 143.9 286.61H102.4C102.4 326.42 129.62 349.04 177.66 349.04Z M266.47 346.14H346.93C386.97 346.14 409.6 325.09 409.6 295.2C409.6 269.67 392.3 253.22 369.79 251.77V251.52C390.12 247.05 403.31 232.41 403.31 211.6C403.31 184.62 381.53 165.86 341.48 165.86H266.47ZM308.94 312.74V270.76H340.03C355.64 270.76 365.2 278.99 365.2 292.06C365.2 305 355.52 312.74 339.79 312.74ZM308.94 239.06V199.26H337.37C351.28 199.26 359.87 207 359.87 219.1C359.87 231.32 351.28 239.06 337.37 239.06Z";

/** SB monogram. Same artwork as src/app/icon.svg (the favicon). */
export function Logo({ size = 36, className }: { size?: number; className?: string }) {
  const id = React.useId().replace(/:/g, "");
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 512 512"
      role="img"
      aria-label="Sk Sahir Box logo"
    >
      <defs>
        <linearGradient id={`g${id}`} x1="0" y1="0" x2="512" y2="512" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#8b5cf6" />
          <stop offset="0.55" stopColor="#6366f1" />
          <stop offset="1" stopColor="#22d3ee" />
        </linearGradient>
        <radialGradient id={`h${id}`} cx="0.25" cy="0.15" r="0.8">
          <stop offset="0" stopColor="#fff" stopOpacity="0.35" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="512" height="512" rx="120" fill={`url(#g${id})`} />
      <rect width="512" height="512" rx="120" fill={`url(#h${id})`} />
      <path d={GLYPH} fill="#fff" />
    </svg>
  );
}
