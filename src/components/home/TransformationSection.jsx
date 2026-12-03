export default function TransformationSection() {
  return (
    <>
      <section className="w-full px-margin-tablet lg:px-margin-desktop py-space-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-space-lg">
          <div>
            <span className="font-label-eyebrow text-label-eyebrow text-secondary uppercase tracking-widest flex items-center gap-2 mb-space-xs">
              <span className="w-4 h-px bg-secondary"></span> THE 5-STAGE TRANSFORMATION
            </span>
            <h2 className="font-headline-lg text-headline-lg-mobile lg:text-headline-lg text-primary tracking-tight">
              Systematic Skill Acquisition
            </h2>
          </div>
          <span className="font-body-sm text-body-sm text-on-surface-variant mt-2 md:mt-0">
            Continuous progression structure · Monitored peer rubrics
          </span>
        </div>
        <div className="w-full flex flex-col border-t border-outline-variant/35">
          <div className="py-space-md border-b border-outline-variant/35 grid grid-cols-1 md:grid-cols-12 gap-space-sm md:gap-gutter items-center">
            <div className="md:col-span-2 flex items-baseline gap-space-sm">
              <span className="font-metric-numeral text-metric-numeral text-secondary">01</span>
              <span className="font-headline-sm text-headline-sm text-primary">Learn</span>
            </div>
            <div className="md:col-span-8">
              <p className="font-body-md text-body-md text-on-surface-variant">
                Foundations of large language models, prompt engineering architecture, safety
                boundaries, hallucination checks, and systematic bias verification across localized
                dialects.
              </p>
            </div>
            <div className="md:col-span-2 flex justify-start md:justify-end">
              <span className="inline-block px-3 py-1 rounded-full bg-surface-container-high text-primary font-label-eyebrow text-label-eyebrow uppercase">
                Week 01 Focus
              </span>
            </div>
          </div>
          <div className="py-space-md border-b border-outline-variant/35 grid grid-cols-1 md:grid-cols-12 gap-space-sm md:gap-gutter items-center">
            <div className="md:col-span-2 flex items-baseline gap-space-sm">
              <span className="font-metric-numeral text-metric-numeral text-secondary">02</span>
              <span className="font-headline-sm text-headline-sm text-primary">Build</span>
            </div>
            <div className="md:col-span-8">
              <p className="font-body-md text-body-md text-on-surface-variant">
                Target audience mapping, bilingual Amharic and English campaign structuring,
                multi-platform narrative hooks, and systematic editorial calendar generation.
              </p>
            </div>
            <div className="md:col-span-2 flex justify-start md:justify-end">
              <span className="inline-block px-3 py-1 rounded-full bg-surface-container-high text-primary font-label-eyebrow text-label-eyebrow uppercase">
                Week 02 Focus
              </span>
            </div>
          </div>
          <div className="py-space-md border-b border-outline-variant/35 grid grid-cols-1 md:grid-cols-12 gap-space-sm md:gap-gutter items-center">
            <div className="md:col-span-2 flex items-baseline gap-space-sm">
              <span className="font-metric-numeral text-metric-numeral text-secondary">03</span>
              <span className="font-headline-sm text-headline-sm text-primary">Produce</span>
            </div>
            <div className="md:col-span-8">
              <p className="font-body-md text-body-md text-on-surface-variant">
                Visual graphics synthesis, aesthetic typography layouts, ethical C2PA watermarking,
                and production of 30–60s captioned high-engagement vertical video assets.
              </p>
            </div>
            <div className="md:col-span-2 flex justify-start md:justify-end">
              <span className="inline-block px-3 py-1 rounded-full bg-surface-container-high text-primary font-label-eyebrow text-label-eyebrow uppercase">
                Week 03 Focus
              </span>
            </div>
          </div>
          <div className="py-space-md border-b border-outline-variant/35 grid grid-cols-1 md:grid-cols-12 gap-space-sm md:gap-gutter items-center">
            <div className="md:col-span-2 flex items-baseline gap-space-sm">
              <span className="font-metric-numeral text-metric-numeral text-secondary">04</span>
              <span className="font-headline-sm text-headline-sm text-primary">Present</span>
            </div>
            <div className="md:col-span-8">
              <p className="font-body-md text-body-md text-on-surface-variant">
                Public-facing portfolio curation, complete prompt audit decks, documented revision
                histories, and a formal 5-minute virtual defense before institutional jurors.
              </p>
            </div>
            <div className="md:col-span-2 flex justify-start md:justify-end">
              <span className="inline-block px-3 py-1 rounded-full bg-surface-container-high text-primary font-label-eyebrow text-label-eyebrow uppercase">
                Week 04 Focus
              </span>
            </div>
          </div>
          <div className="py-space-md border-b border-outline-variant/35 grid grid-cols-1 md:grid-cols-12 gap-space-sm md:gap-gutter items-center">
            <div className="md:col-span-2 flex items-baseline gap-space-sm">
              <span className="font-metric-numeral text-metric-numeral text-secondary">05</span>
              <span className="font-headline-sm text-headline-sm text-primary">Grow</span>
            </div>
            <div className="md:col-span-8">
              <p className="font-body-md text-body-md text-on-surface-variant">
                Ongoing creative practice, digital storytelling masterclasses, placement in our
                national creator registry, and peer mentorship access within the Pan-African youth
                network.
              </p>
            </div>
            <div className="md:col-span-2 flex justify-start md:justify-end">
              <span className="inline-block px-3 py-1 rounded-full bg-secondary text-on-secondary font-label-eyebrow text-label-eyebrow uppercase">
                Alumni Status
              </span>
            </div>
          </div>
        </div>
      </section>
      <div className="w-full text-outline-variant/30 overflow-hidden">
        <svg
          className="w-full h-3 fill-none stroke-current stroke-1"
          preserveAspectRatio="none"
          viewBox="0 0 1200 6"
        >
          <path d="M0,3 Q300,0 600,3 T1200,3"></path>
        </svg>
      </div>
    </>
  );
}
