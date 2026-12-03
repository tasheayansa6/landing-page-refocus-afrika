import { useState } from "react";
import { applicationSteps, pathwayChips, REGISTRATION_URL } from "../../data/site";

const activeChipClasses = "bg-primary text-on-primary";
const inactiveChipClasses = "bg-surface-container-high text-on-surface-variant hover:text-primary";

export default function ApplicationSection() {
  const [activeChip, setActiveChip] = useState(0);

  return (
    <section className="w-full px-margin-tablet lg:px-margin-desktop py-space-xl">
      <div className="max-w-4xl mx-auto flex flex-col items-center text-center">
        <span className="font-label-eyebrow text-label-eyebrow text-secondary uppercase tracking-widest flex items-center gap-2 mb-space-xs">
          <span className="w-4 h-px bg-secondary" /> APPLICATION PATHWAYS
        </span>
        <h2 className="font-headline-lg text-headline-lg-mobile lg:text-headline-lg text-primary tracking-tight mb-space-sm">
          Your Next Opportunity Starts Here
        </h2>
        <p className="font-body-md text-body-md text-on-surface-variant max-w-xl mb-space-lg">
          Select your candidate profile to join our subsidized national cohort. Rolling admissions
          evaluated on curiosity, commitment, and creative drive.
        </p>

        <div className="flex flex-wrap justify-center gap-space-xs mb-space-lg" id="pathway-chips">
          {pathwayChips.map((chip, index) => (
            <button
              key={chip}
              className={`pathway-btn px-5 py-2 rounded-full font-label-button text-label-button text-xs tracking-wider uppercase transition-all ${
                activeChip === index ? activeChipClasses : inactiveChipClasses
              }`}
              type="button"
              aria-pressed={activeChip === index}
              onClick={() => setActiveChip(index)}
            >
              {chip}
            </button>
          ))}
        </div>

        <div className="w-full grid grid-cols-2 sm:grid-cols-5 gap-space-sm text-left pt-space-md border-t border-outline-variant/35 mb-space-xl">
          {applicationSteps.map((item, index) => (
            <div
              key={item.step}
              className={
                index === applicationSteps.length - 1 ? "col-span-2 sm:col-span-1" : undefined
              }
            >
              <span className="font-label-eyebrow text-secondary text-xs font-bold block mb-1">
                {item.step}
              </span>
              <h5 className="font-body-md text-primary font-bold text-sm">{item.title}</h5>
              <p className="font-body-sm text-on-surface-variant text-xs mt-0.5">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <a
          className="inline-flex items-center justify-center bg-secondary-container text-on-secondary font-label-button text-label-button tracking-wider uppercase px-10 py-4 rounded-full text-base hover:bg-primary transition-colors"
          href={REGISTRATION_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          Begin Cohort Registration →
        </a>
        <p className="font-body-sm text-body-sm text-on-surface-variant mt-space-md max-w-lg text-center text-xs">
          <strong className="text-primary font-semibold">Institutional Safeguarding Note:</strong>{" "}
          Applicants aged 16–18 participate in simulated sandbox environments with guardian
          awareness. Zero commercial data harvesting. Full privacy protection.
        </p>
      </div>
    </section>
  );
}
