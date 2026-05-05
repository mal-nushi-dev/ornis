import { GitHubIcon, GlobeIcon, LinkedInIcon } from "./icons";

const socialIconClass =
  "text-olive transition-colors duration-200 hover:text-gold focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 focus:ring-offset-cream";

/**
 * Renders the global site footer, including author attribution,
 * site credits, and social media links.
 *
 * Aligned with Phase 4 of DESIGN.md: Footer Elements.
 */
export function Footer() {
  return (
    <footer className="flex flex-col items-center gap-2.5 border-t border-sage py-6.25 text-center">
      <span className="text-[10px] leading-3.25 text-olive">Mal Nushi</span>
      <span className="text-[10px] leading-3.25 text-olive">
        Made with ♡ in Charlotte
      </span>
      <div className="flex items-center gap-3.5">
        <a
          href="https://github.com/"
          aria-label="GitHub"
          target="_blank"
          rel="noopener noreferrer"
          className={socialIconClass}
        >
          <GitHubIcon className="h-3.25 w-3.25" />
        </a>
        <a
          href="https://www.linkedin.com/"
          aria-label="LinkedIn"
          target="_blank"
          rel="noopener noreferrer"
          className={socialIconClass}
        >
          <LinkedInIcon className="h-3.25 w-3.25" />
        </a>
        <a
          href="#"
          aria-label="Personal site"
          target="_blank"
          rel="noopener noreferrer"
          className={socialIconClass}
        >
          <GlobeIcon className="h-3.25 w-3.25" />
        </a>
      </div>
    </footer>
  );
}
