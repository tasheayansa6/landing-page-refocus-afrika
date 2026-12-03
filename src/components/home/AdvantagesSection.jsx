export default function AdvantagesSection() {
  return (
    <>
      <section className="w-full px-margin-tablet lg:px-margin-desktop py-space-xl">
        <div className="mb-space-lg">
          <span className="font-label-eyebrow text-label-eyebrow text-secondary uppercase tracking-widest flex items-center gap-2 mb-space-xs">
            <span className="w-4 h-px bg-secondary"></span> CORE ADVANTAGES
          </span>
          <h2 className="font-headline-lg text-headline-lg-mobile lg:text-headline-lg text-primary tracking-tight">
            Engineered for Lasting National Impact
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-gutter-desktop">
          <div className="flex flex-col">
            <div className="h-1 w-8 bg-secondary mb-space-sm"></div>
            <h4 className="font-body-lg text-body-lg font-bold text-primary mb-space-xs">
              Practical-Based Training
            </h4>
            <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
              100% applied production over abstract computational theory. Every concept translates
              directly into executable prompts and assets within the same session.
            </p>
          </div>
          <div className="flex flex-col">
            <div className="h-1 w-8 bg-secondary mb-space-sm"></div>
            <h4 className="font-body-lg text-body-lg font-bold text-primary mb-space-xs">
              AI + Content Together
            </h4>
            <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
              Generative LLMs paired natively with multi-platform creative strategy. Tech literacy
              without artistic narrative produces hollow output.
            </p>
          </div>
          <div className="flex flex-col">
            <div className="h-1 w-8 bg-secondary mb-space-sm"></div>
            <h4 className="font-body-lg text-body-lg font-bold text-primary mb-space-xs">
              Responsible &amp; Verified
            </h4>
            <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
              Rigorous source attribution, Amharic factual accuracy checks, clear AI content
              disclosure, and strict adherence to data sovereignty principles.
            </p>
          </div>
          <div className="flex flex-col">
            <div className="h-1 w-8 bg-secondary mb-space-sm"></div>
            <h4 className="font-body-lg text-body-lg font-bold text-primary mb-space-xs">
              Portfolio-First Outcomes
            </h4>
            <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
              Graduates exit with five concrete, client-ready deliverables publicly accessible on a
              dedicated digital portfolio page by Day 30.
            </p>
          </div>
          <div className="flex flex-col">
            <div className="h-1 w-8 bg-secondary mb-space-sm"></div>
            <h4 className="font-body-lg text-body-lg font-bold text-primary mb-space-xs">
              Inclusive Device Access
            </h4>
            <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
              Hybrid access model. Workflows optimized for mobile devices and standard internet
              connections, reinforced by our Addis Ababa regional partner hubs.
            </p>
          </div>
        </div>
      </section>
      <div className="w-full px-margin-tablet lg:px-margin-desktop">
        <div className="h-px bg-outline-variant/35 w-full"></div>
      </div>
    </>
  );
}
