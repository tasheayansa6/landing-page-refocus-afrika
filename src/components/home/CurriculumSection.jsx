import { REGISTRATION_URL } from "../../data/site";

export default function CurriculumSection() {
  return (
    <>
      <section className="w-full px-margin-tablet lg:px-margin-desktop py-space-xl" id="curriculum">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-space-lg">
          <div>
            <span className="font-label-eyebrow text-label-eyebrow text-secondary uppercase tracking-widest flex items-center gap-2 mb-space-xs">
              <span className="w-4 h-px bg-secondary"></span> SYLLABUS &amp; MODULE CATALOGUE
            </span>
            <h2 className="font-headline-lg text-headline-lg-mobile lg:text-headline-lg text-primary tracking-tight">
              Four Core Learning Modules
            </h2>
          </div>
          <a
            className="inline-flex items-center gap-1 font-body-sm text-body-sm text-secondary hover:text-primary transition-colors mt-2 md:mt-0 font-semibold underline underline-offset-4"
            href={REGISTRATION_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            Register for Modules →
          </a>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-gutter-desktop gap-y-space-lg">
          <div className="flex flex-col pb-space-md border-b border-outline-variant/35">
            <div className="flex items-baseline justify-between mb-space-xs">
              <span className="font-label-eyebrow text-label-eyebrow text-secondary uppercase tracking-widest">
                MODULE 01 · WEEK 1
              </span>
              <span className="font-body-sm text-body-sm text-on-surface-variant">
                6 Hours Live
              </span>
            </div>
            <h3 className="font-headline-sm text-headline-sm text-primary mb-space-xs">
              AI Literacy &amp; Prompt Engineering Architecture
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed mb-space-sm">
              Demystifying foundational generative algorithms, context window mechanics,
              temperature/parameter tuning, and zero-shot to few-shot prompting patterns.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="text-xs px-2.5 py-1 rounded bg-surface-container text-primary font-medium">
                LLM Parameter Basics
              </span>
              <span className="text-xs px-2.5 py-1 rounded bg-surface-container text-primary font-medium">
                Prompt Taxonomies
              </span>
              <span className="text-xs px-2.5 py-1 rounded bg-surface-container text-primary font-medium">
                Ethical Safe-Use
              </span>
            </div>
          </div>
          <div className="flex flex-col pb-space-md border-b border-outline-variant/35">
            <div className="flex items-baseline justify-between mb-space-xs">
              <span className="font-label-eyebrow text-label-eyebrow text-secondary uppercase tracking-widest">
                MODULE 02 · WEEK 2
              </span>
              <span className="font-body-sm text-body-sm text-on-surface-variant">
                6 Hours Live
              </span>
            </div>
            <h3 className="font-headline-sm text-headline-sm text-primary mb-space-xs">
              Bilingual Narrative &amp; Social Content Strategy
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed mb-space-sm">
              Synthesizing high-retention social campaigns across Amharic and English. Crafting
              scroll-stopping hooks, editorial calendars, and community-first value propositions.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="text-xs px-2.5 py-1 rounded bg-surface-container text-primary font-medium">
                Amharic Script Synthesis
              </span>
              <span className="text-xs px-2.5 py-1 rounded bg-surface-container text-primary font-medium">
                Campaign Cadence
              </span>
              <span className="text-xs px-2.5 py-1 rounded bg-surface-container text-primary font-medium">
                Audience Segmentation
              </span>
            </div>
          </div>
          <div className="flex flex-col pb-space-md border-b border-outline-variant/35">
            <div className="flex items-baseline justify-between mb-space-xs">
              <span className="font-label-eyebrow text-label-eyebrow text-secondary uppercase tracking-widest">
                MODULE 03 · WEEK 3
              </span>
              <span className="font-body-sm text-body-sm text-on-surface-variant">
                6 Hours Live
              </span>
            </div>
            <h3 className="font-headline-sm text-headline-sm text-primary mb-space-xs">
              Visual Synthesis &amp; Vertical Video Production
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed mb-space-sm">
              Transforming written drafts into high-impact digital graphics and 30-60 second
              vertical motion content. Typography layering, pacing, and automatic audio captioning.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="text-xs px-2.5 py-1 rounded bg-surface-container text-primary font-medium">
                Generative Assets
              </span>
              <span className="text-xs px-2.5 py-1 rounded bg-surface-container text-primary font-medium">
                Short-Form Scripting
              </span>
              <span className="text-xs px-2.5 py-1 rounded bg-surface-container text-primary font-medium">
                C2PA Verification
              </span>
            </div>
          </div>
          <div className="flex flex-col pb-space-md border-b border-outline-variant/35">
            <div className="flex items-baseline justify-between mb-space-xs">
              <span className="font-label-eyebrow text-label-eyebrow text-secondary uppercase tracking-widest">
                MODULE 04 · WEEK 4
              </span>
              <span className="font-body-sm text-body-sm text-on-surface-variant">
                6 Hours Live
              </span>
            </div>
            <h3 className="font-headline-sm text-headline-sm text-primary mb-space-xs">
              Portfolio Deployment &amp; Live Defense
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed mb-space-sm">
              Consolidating 5 signature creative works into a verified digital portfolio. Defending
              creation methods, ethical integrity, and creative decisions before a panel of industry
              mentors.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="text-xs px-2.5 py-1 rounded bg-surface-container text-primary font-medium">
                Portfolio Architecture
              </span>
              <span className="text-xs px-2.5 py-1 rounded bg-surface-container text-primary font-medium">
                Mock Defense
              </span>
              <span className="text-xs px-2.5 py-1 rounded bg-surface-container text-primary font-medium">
                Sovereign Credentials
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
