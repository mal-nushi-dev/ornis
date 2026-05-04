import { GitHubIcon, GlobeIcon, LinkedInIcon } from "./icons";

const socialIconClass =
  "text-olive transition-colors duration-200 hover:text-gold focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 focus:ring-offset-cream";

export function Footer() {
  return (
    <footer className="flex flex-col items-center gap-[10px] border-t border-sage py-[25px] text-center">
      <span className="font-sora text-[10px] leading-[13px] text-olive">
        Mai Nushi
      </span>
      <span className="font-sora text-[10px] leading-[13px] text-olive">
        Made with ♡ in Charlotte
      </span>
      <div className="flex items-center gap-[14px]">
        <a
          href="https://github.com/"
          aria-label="GitHub"
          className={socialIconClass}
        >
          <GitHubIcon className="h-[13px] w-[13px]" />
        </a>
        <a
          href="https://www.linkedin.com/"
          aria-label="LinkedIn"
          className={socialIconClass}
        >
          <LinkedInIcon className="h-[13px] w-[13px]" />
        </a>
        <a
          href="#"
          aria-label="Personal site"
          className={socialIconClass}
        >
          <GlobeIcon className="h-[13px] w-[13px]" />
        </a>
      </div>
    </footer>
  );
}
