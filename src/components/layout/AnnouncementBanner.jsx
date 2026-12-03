import { REGISTRATION_URL } from "../../data/site";

export default function AnnouncementBanner() {
  return (
    <a
      href={REGISTRATION_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed top-0 inset-x-0 z-[60] flex items-center justify-center gap-2.5 bg-[#020026] text-white text-center text-xs sm:text-sm font-semibold tracking-wide px-3 py-2.5 hover:bg-[#0a0840] transition-colors"
    >
      <span
        className="inline-block w-2 h-2 rounded-full bg-[#e53935] shrink-0"
        aria-hidden="true"
      />
      <span className="min-w-0 truncate whitespace-nowrap sm:hidden">
        Register for the 30-Day AI Program
      </span>
      <span className="hidden sm:inline">
        Register for 30-Day AI Literacy & Social Media Content Creation Program
      </span>
      <span className="shrink-0" aria-hidden="true">
        →
      </span>
    </a>
  );
}
