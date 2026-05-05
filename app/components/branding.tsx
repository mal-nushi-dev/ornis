import Link from "next/link";

/**
 * Renders the global site branding header, including the main Ornis logo
 * and author byline.
 */
export function Branding() {
  return (
    <header
      className="flex flex-col items-center gap-3 border-b border-sage py-6.25 text-center"
      aria-label="Site branding"
    >
      <Link
        href="/"
        className="font-fraunces text-5xl font-normal leading-tight text-forest md:text-[64px] md:leading-19.75 transition-colors duration-200 hover:text-gold focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 focus:ring-offset-cream"
        aria-label="Ornis — home"
      >
        ORNIS
      </Link>
      <span className="text-[10px] leading-3.25 font-normal text-olive">
        By Mal Nushi
      </span>
    </header>
  );
}
