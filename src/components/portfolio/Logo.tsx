import Image from "next/image";

export function Logo({ size = 36, className }: { size?: number; className?: string }) {
  return (
    <Image
      className={className}
      src="/images/sahir-monogram.png"
      width={size * 2}
      height={size}
      alt="Sk Sahir Box logo"
    />
  );
}
