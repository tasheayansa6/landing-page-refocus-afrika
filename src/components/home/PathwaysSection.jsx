export default function PathwaysSection() {
  return (
    <>
      <section id="portfolio" className="w-full px-margin-tablet lg:px-margin-desktop py-space-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-desktop items-start">
          <div className="lg:col-span-5">
            <span className="font-label-eyebrow text-label-eyebrow text-secondary uppercase tracking-widest flex items-center gap-2 mb-space-xs">
              <span className="w-4 h-px bg-secondary"></span> FUTURE PATHWAYS
            </span>
            <h2 className="font-headline-lg text-headline-lg-mobile lg:text-headline-lg text-primary tracking-tight mb-space-sm">
              Where Creative AI Skills Lead
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed mb-space-md">
              We maintain an honest, educational focus. This program does not make deceptive income
              or quick-employment promises. Instead, it unlocks validated capabilities across
              emerging creative sectors:
            </p>
            <div className="p-space-sm bg-surface-container-high rounded-none border-l-2 border-secondary flex items-start gap-space-xs">
              <span className="material-symbols-outlined text-secondary text-xl">verified</span>
              <span className="font-body-sm text-body-sm text-primary">
                Curriculum aligned with the Ministry of Innovation &amp; Technology's Digital
                Ethiopia 2025 Strategy framework.
              </span>
            </div>
          </div>
          <div className="lg:col-span-7 flex flex-col divide-y divide-outline-variant/35 border-y border-outline-variant/35">
            <div className="py-space-md flex items-start gap-space-md">
              <span className="font-headline-sm text-secondary font-bold">01</span>
              <div>
                <h4 className="font-body-lg text-body-lg font-bold text-primary">
                  Content Creator &amp; Storyteller Foundations
                </h4>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                  Produce cultural commentary, agricultural stories, and educational threads with
                  disciplined multi-format delivery.
                </p>
              </div>
            </div>
            <div className="py-space-md flex items-start gap-space-md">
              <span className="font-headline-sm text-secondary font-bold">02</span>
              <div>
                <h4 className="font-body-lg text-body-lg font-bold text-primary">
                  Junior Social Media &amp; Campaign Assistant
                </h4>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                  Support local enterprise, NGOs, and cooperatives with content ideation, automated
                  asset resizing, and scheduled publishing workflows.
                </p>
              </div>
            </div>
            <div className="py-space-md flex items-start gap-space-md">
              <span className="font-headline-sm text-secondary font-bold">03</span>
              <div>
                <h4 className="font-body-lg text-body-lg font-bold text-primary">
                  Multilingual Digital Communicator
                </h4>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                  Bridge local communities and international audiences through synchronized English
                  and Amharic messaging.
                </p>
              </div>
            </div>
            <div className="py-space-md flex items-start gap-space-md">
              <span className="font-headline-sm text-secondary font-bold">04</span>
              <div>
                <h4 className="font-body-lg text-body-lg font-bold text-primary">
                  AI-Assisted Productivity &amp; Creative Research
                </h4>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                  Apply advanced prompting for academic synthesis, rapid literature review, and
                  creative ideation in university or vocational settings.
                </p>
              </div>
            </div>
            <div className="py-space-md flex items-start gap-space-md">
              <span className="font-headline-sm text-secondary font-bold">05</span>
              <div>
                <h4 className="font-body-lg text-body-lg font-bold text-primary">
                  Independent Creative Portfolio Readiness
                </h4>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                  Enter freelance networks or apply for higher academic fellowships backed by a live
                  public portfolio instead of an unverified CV.
                </p>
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
