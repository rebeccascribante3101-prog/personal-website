import Image from "next/image";

export function WaveEquationBackground() {
  return (
    <picture className="wave-equation-background">
      <source
        media="(prefers-reduced-motion: reduce)"
        srcSet="/projects/wave-equation-still.png"
      />
      <Image
        alt=""
        height={322}
        src="/projects/wave-equation-transparent.webp"
        unoptimized
        width={540}
      />
    </picture>
  );
}
