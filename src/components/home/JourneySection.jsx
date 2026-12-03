export default function JourneySection() {
  return (
    <>
      <section id="programme" className="w-full px-margin-tablet lg:px-margin-desktop py-space-xl">
        <div className="max-w-4xl mb-space-lg">
          <span className="font-label-eyebrow text-label-eyebrow text-secondary uppercase tracking-widest flex items-center gap-2 mb-space-xs">
            <span className="w-4 h-px bg-secondary"></span> CORE JOURNEY
          </span>
          <h2 className="font-headline-lg text-headline-lg-mobile lg:text-headline-lg text-primary tracking-tight">
            From First Prompt to Verified Digital Portfolio
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant mt-space-xs">
            A calibrated 30-day accelerated trajectory guiding young Ethiopian storytellers from
            algorithmic fundamentals to client-ready production.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-y-8 gap-x-3 items-start relative pt-4">
          <div className="flex flex-col items-center md:items-start text-center md:text-left group">
            <div className="flex items-center w-full justify-between mb-3">
              <div className="px-5 py-2 rounded-full bg-primary text-on-primary font-label-button text-label-button tracking-wider uppercase">
                01. LEARN
              </div>
              <span className="hidden md:block text-secondary-container font-bold text-xl select-none pr-1">
                →
              </span>
            </div>
            <span className="font-body-sm text-body-sm text-primary font-semibold">
              AI Foundations &amp; Prompting
            </span>
            <span className="font-body-sm text-body-sm text-on-surface-variant text-xs mt-1">
              Sovereign LLMs, syntax structure &amp; bias audit
            </span>
          </div>
          <div className="flex flex-col items-center md:items-start text-center md:text-left group">
            <div className="flex items-center w-full justify-between mb-3">
              <div className="px-5 py-2 rounded-full bg-surface-container-high text-primary font-label-button text-label-button tracking-wider uppercase">
                02. CREATE
              </div>
              <span className="hidden md:block text-secondary-container font-bold text-xl select-none pr-1">
                →
              </span>
            </div>
            <span className="font-body-sm text-body-sm text-primary font-semibold">
              Stories &amp; Written Campaigns
            </span>
            <span className="font-body-sm text-body-sm text-on-surface-variant text-xs mt-1">
              Bilingual Amharic/English narrative strategy
            </span>
          </div>
          <div className="flex flex-col items-center md:items-start text-center md:text-left group">
            <div className="flex items-center w-full justify-between mb-3">
              <div className="px-5 py-2 rounded-full bg-surface-container-high text-primary font-label-button text-label-button tracking-wider uppercase">
                03. PRODUCE
              </div>
              <span className="hidden md:block text-secondary-container font-bold text-xl select-none pr-1">
                →
              </span>
            </div>
            <span className="font-body-sm text-body-sm text-primary font-semibold">
              Graphics &amp; Short Video
            </span>
            <span className="font-body-sm text-body-sm text-on-surface-variant text-xs mt-1">
              Multi-modal synthesis, pacing &amp; motion reels
            </span>
          </div>
          <div className="flex flex-col items-center md:items-start text-center md:text-left group">
            <div className="flex items-center w-full justify-between mb-3">
              <div className="px-5 py-2 rounded-full bg-surface-container-high text-primary font-label-button text-label-button tracking-wider uppercase">
                04. SHOWCASE
              </div>
              <span className="hidden md:block text-secondary-container font-bold text-xl select-none pr-1">
                →
              </span>
            </div>
            <span className="font-body-sm text-body-sm text-primary font-semibold">
              Portfolio Defense
            </span>
            <span className="font-body-sm text-body-sm text-on-surface-variant text-xs mt-1">
              Live jury review, process deck presentation
            </span>
          </div>
          <div className="flex flex-col items-center md:items-start text-center md:text-left group">
            <div className="flex items-center w-full justify-between mb-3">
              <div className="px-5 py-2 rounded-full bg-secondary-container text-on-secondary font-label-button text-label-button tracking-wider uppercase">
                05. GROW
              </div>
            </div>
            <span className="font-body-sm text-body-sm text-primary font-semibold">
              Creative Independence
            </span>
            <span className="font-body-sm text-body-sm text-on-surface-variant text-xs mt-1">
              Verified national alumni badge &amp; pathways
            </span>
          </div>
        </div>
      </section>
      <div className="w-full px-margin-tablet lg:px-margin-desktop">
        <div className="h-px bg-outline-variant/35 w-full"></div>
      </div>
    </>
  );
}
