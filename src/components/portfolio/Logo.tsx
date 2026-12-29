import Image from "next/image";

export function Logo({ size = 36, className }: { size?: number; className?: string }) {
  return (
    <span className={`pf-logo-mark${className ? ` ${className}` : ""}`}>
      <Image
        src="/images/sahir-monogram.png"
        width={size * 2}
        height={size}
        alt="Sk Sahir Box logo"
      />
    </span>
  );
}
