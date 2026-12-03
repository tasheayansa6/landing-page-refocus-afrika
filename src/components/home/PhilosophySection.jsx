export default function PhilosophySection() {
  return (
    <>
      <section className="w-full px-margin-tablet lg:px-margin-desktop py-space-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-desktop items-baseline">
          <div className="lg:col-span-4">
            <span className="font-label-eyebrow text-label-eyebrow text-secondary uppercase tracking-widest flex items-center gap-2 mb-space-sm">
              <span className="w-4 h-px bg-secondary"></span> PHILOSOPHY &amp; PRINCIPLES
            </span>
            <h3 className="font-headline-md text-primary tracking-tight">
              Beyond Decorative Certification
            </h3>
          </div>
          <div className="lg:col-span-8 flex flex-col gap-space-md">
            <p className="font-mission-statement text-headline-sm italic text-primary leading-relaxed">
              “One focused programme. One creative portfolio. One bigger opportunity.”
            </p>
            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
              The Ethiopian youth dividend represents our nation’s most potent developmental
              leverage. Conventional technical bootcamps reward passive attendance with paper
              certificates that hold no market currency. The Youth AI Empowerment Initiative anchors
              every instruction hour to tangible production:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md pt-space-xs">
              <div className="flex items-start gap-space-sm">
                <span className="font-metric-numeral text-secondary text-xl leading-none">—</span>
                <div>
                  <h4 className="font-body-md text-body-md font-bold text-primary">
                    Tangible Production Experience
                  </h4>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                    Real client simulation briefs with real-world distribution metrics.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-space-sm">
                <span className="font-metric-numeral text-secondary text-xl leading-none">—</span>
                <div>
                  <h4 className="font-body-md text-body-md font-bold text-primary">
                    Verified 5-Piece Public Portfolio
                  </h4>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                    Independently hosted GitHub/Vercel microsite showcasing end-to-end deliverables.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-space-sm">
                <span className="font-metric-numeral text-secondary text-xl leading-none">—</span>
                <div>
                  <h4 className="font-body-md text-body-md font-bold text-primary">
                    Cultural Heritage Anchoring
                  </h4>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                    Prompts that celebrate Ethiopia's languages, agricultural wealth, and
                    pan-African identity.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-space-sm">
                <span className="font-metric-numeral text-secondary text-xl leading-none">—</span>
                <div>
                  <h4 className="font-body-md text-body-md font-bold text-primary">
                    Responsible AI Habits
                  </h4>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                    Mandatory disclosure tags, attribution codes, and proactive mitigation of
                    algorithmic bias.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="w-full px-margin-tablet lg:px-margin-desktop">
        <div className="h-px bg-outline-variant/35 w-full"></div>
      </div>
    </>
  );
}
