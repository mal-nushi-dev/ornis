import Link from "next/link";

export function Branding() {
  return (
    <header
      className="flex flex-col items-center gap-1 border-b border-sage py-[25px] text-center"
      aria-label="Site branding"
    >
      <Link
        href="/"
        className="font-fraunces text-5xl font-normal leading-tight text-forest md:text-[64px] md:leading-[79px] transition-colors duration-200 hover:text-gold focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 focus:ring-offset-cream"
        aria-label="Ornis — home"
      >
        ORNIS
      </Link>
      <span className="font-sora text-[10px] leading-[13px] font-normal text-olive">
        By Mai Nushi
      </span>
    </header>
  );
}
