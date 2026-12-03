import { REGISTRATION_URL } from "../../data/site";

export default function CalloutSection() {
  return (
    <>
      <section className="w-full px-margin-tablet lg:px-margin-desktop py-space-xl">
        <div className="w-full bg-primary-container text-on-primary-container p-space-lg lg:p-space-2xl relative overflow-hidden flex flex-col items-center text-center">
          <div className="absolute inset-0 pointer-events-none opacity-10">
            <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 1000 300">
              <line stroke="currentColor" strokeWidth="1" x1="0" x2="1000" y1="50" y2="50"></line>
              <line stroke="currentColor" strokeWidth="1" x1="0" x2="1000" y1="150" y2="150"></line>
              <line stroke="currentColor" strokeWidth="1" x1="0" x2="1000" y1="250" y2="250"></line>
            </svg>
          </div>
          <span className="font-label-eyebrow text-label-eyebrow text-secondary-container tracking-widest uppercase mb-space-sm relative z-10">
            ETHIOPIAN YOUTH AI INITIATIVE · COHORT 01
          </span>
          <h2 className="font-display-hero text-headline-lg-mobile lg:text-headline-lg text-on-tertiary tracking-tight max-w-2xl mb-space-md relative z-10">
            Ready to shape Ethiopia’s digital storytelling future?
          </h2>
          <div className="flex flex-col sm:flex-row items-center gap-space-md relative z-10">
            <a
              className="inline-flex items-center justify-center bg-secondary-container text-on-secondary font-label-button text-label-button uppercase px-8 py-3.5 rounded-full hover:bg-on-tertiary hover:text-primary transition-colors"
              href={REGISTRATION_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Register for Cohort 01 Now →
            </a>
          </div>
          <span className="font-body-sm text-body-sm text-on-primary-container mt-space-md text-xs relative z-10">
            Subsidized national initiative · Selective rolling admissions · Certified digital
            credentials
          </span>
        </div>
      </section>
    </>
  );
}
