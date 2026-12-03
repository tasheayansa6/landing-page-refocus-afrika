import { useState } from "react";
import { applicationSteps, faqs, pathwayChips, REGISTRATION_URL } from "../../data/site";

const activeChipClasses = "bg-primary text-on-primary";
const inactiveChipClasses = "bg-surface-container-high text-on-surface-variant hover:text-primary";
const faqLinkClasses =
  "font-medium break-all text-secondary underline decoration-secondary/40 underline-offset-2 transition-colors hover:text-primary hover:decoration-primary";

function FaqAnswer({ answer }) {
  const parts = Array.isArray(answer) ? answer : [{ text: answer }];

  return (
    <p className="break-words font-body-md text-body-md text-on-surface-variant">
      {parts.map((part, index) =>
        part.href ? (
          <a
            key={index}
            className={faqLinkClasses}
            href={part.href}
            {...(part.href.startsWith("http")
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
          >
            {part.text}
          </a>
        ) : (
          <span key={index}>{part.text}</span>
        )
      )}
    </p>
  );
}

function FaqItem({ faq, index, isOpen, onToggle }) {
  const panelId = `faq-panel-${index}`;
  const buttonId = `faq-button-${index}`;

  return (
    <div className="border-b border-outline-variant/35">
      <h4>
        <button
          id={buttonId}
          className="flex w-full items-start justify-between gap-space-md py-space-md text-left transition-colors hover:text-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
          type="button"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={onToggle}
        >
          <span className="flex items-start gap-space-sm">
            <span className="pt-1 font-label-eyebrow text-xs font-bold text-secondary">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="font-body-lg text-body-lg font-semibold text-primary">
              {faq.question}
            </span>
          </span>
          <svg
            className={`mt-1 h-5 w-5 shrink-0 text-secondary transition-transform duration-300 ${
              isOpen ? "rotate-180" : ""
            }`}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>
      </h4>
      {isOpen && (
        <div
          id={panelId}
          role="region"
          aria-labelledby={buttonId}
          className="pb-space-md pl-9 pr-8"
        >
          <FaqAnswer answer={faq.answer} />
        </div>
      )}
    </div>
  );
}

export default function ApplicationSection() {
  const [activeChip, setActiveChip] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);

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

      <div
        id="faq"
        className="mx-auto mt-space-2xl max-w-3xl border-t border-outline-variant/35 pt-space-xl"
      >
        <div className="mb-space-md">
          <span className="mb-space-xs flex items-center gap-2 font-label-eyebrow text-label-eyebrow uppercase tracking-widest text-secondary">
            <span className="h-px w-4 bg-secondary" /> Q&amp;A
          </span>
          <h3 className="font-headline-md text-headline-md text-primary tracking-tight">
            Frequently Asked Questions
          </h3>
        </div>

        <div>
          {faqs.map((faq, index) => (
            <FaqItem
              key={faq.question}
              faq={faq}
              index={index}
              isOpen={openFaq === index}
              onToggle={() => setOpenFaq(openFaq === index ? null : index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
