import { useCallback, useEffect, useRef, useState } from "react";
import { haloRings, teamMembers } from "../../data/leadership";

function LeaderPhoto({ member, className = "" }) {
  if (member.image) {
    return (
      <img
        className={`h-full w-full object-cover object-top ${className}`}
        src={member.image}
        alt={member.alt}
        loading="lazy"
        decoding="async"
      />
    );
  }

  return (
    <span
      aria-hidden="true"
      className={`grid h-full w-full place-items-center bg-gradient-to-br from-primary-container to-secondary font-headline-md text-5xl tracking-wide text-on-primary ${className}`}
    >
      {member.initials}
    </span>
  );
}

function BioList({ items }) {
  return (
    <ul className="space-y-2">
      {items.map((item, index) => {
        const separator = item.indexOf(":");
        const hasLabel = separator > 0 && separator < 48;

        return (
          <li key={index} className="flex gap-2.5">
            <span
              className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rotate-45 border border-secondary"
              aria-hidden="true"
            />
            <span>
              {hasLabel ? (
                <>
                  <strong className="font-semibold text-primary">
                    {item.slice(0, separator)}:
                  </strong>
                  {item.slice(separator + 1)}
                </>
              ) : (
                item
              )}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

function BioContent({ paragraphs }) {
  const blocks = [];

  paragraphs.forEach((paragraph) => {
    if (paragraph.startsWith("• ")) {
      const previous = blocks[blocks.length - 1];

      if (previous?.type === "list") {
        previous.items.push(paragraph.slice(2));
      } else {
        blocks.push({ type: "list", items: [paragraph.slice(2)] });
      }
    } else {
      blocks.push({ type: "paragraph", text: paragraph });
    }
  });

  return (
    <div className="space-y-space-sm font-body-sm text-body-sm text-on-surface-variant">
      {blocks.map((block, index) =>
        block.type === "list" ? (
          <BioList key={index} items={block.items} />
        ) : (
          <p key={index}>{block.text}</p>
        )
      )}
    </div>
  );
}

function TeamModal({ member, onClose }) {
  const closeRef = useRef(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;

      const focusable = dialogRef.current.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[1000] flex items-center justify-center overflow-y-auto bg-primary/75 p-3 backdrop-blur-sm sm:p-7"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        className="relative my-auto w-full max-w-4xl bg-surface-container-lowest p-6 shadow-2xl sm:p-10"
        role="dialog"
        aria-modal="true"
        aria-labelledby="teamModalTitle"
      >
        <button
          ref={closeRef}
          className="absolute right-3.5 top-3.5 grid h-10 w-10 place-items-center rounded-full border border-outline-variant bg-surface-container-lowest text-2xl leading-none text-primary transition-colors hover:bg-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
          type="button"
          aria-label="Close bio"
          onClick={onClose}
        >
          &times;
        </button>

        <p className="font-label-eyebrow text-label-eyebrow uppercase tracking-widest text-secondary">
          Our Team
        </p>

        <div className="mt-space-md grid grid-cols-1 gap-gutter md:grid-cols-[280px_minmax(0,1fr)]">
          <div className="mx-auto aspect-square w-full max-w-[340px] overflow-hidden bg-gradient-to-br from-primary-container to-secondary md:aspect-[4/5]">
            <LeaderPhoto member={member} />
          </div>

          <div className="min-w-0">
            <h2
              id="teamModalTitle"
              className="font-headline-md text-headline-md text-primary tracking-tight"
            >
              {member.name}
            </h2>
            <p className="mt-2 font-label-eyebrow text-label-eyebrow uppercase tracking-widest text-secondary">
              {member.title}
            </p>

            {member.quote && (
              <blockquote className="my-space-md border-l-2 border-secondary-container bg-surface-container-low px-space-md py-space-sm font-headline-sm italic text-primary">
                {member.quote}
              </blockquote>
            )}

            <BioContent paragraphs={member.bio} />
          </div>
        </div>
      </div>
    </div>
  );
}

function LeaderFigure({ member }) {
  return (
    <div
      className="group/leader relative mb-space-md grid h-[214px] w-[214px] place-items-center rounded-full bg-surface-container-lowest shadow-[0_20px_45px_rgba(8,29,56,0.14)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_28px_60px_rgba(8,29,56,0.2)] sm:h-[240px] sm:w-[240px]"
      style={{ "--leader-ring": member.ring }}
    >
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full transition-transform duration-500 group-hover/leader:rotate-6"
        viewBox="0 0 240 240"
        aria-hidden="true"
        focusable="false"
      >
        <g fill="none" stroke="var(--leader-ring)" strokeLinecap="round">
          {haloRings.map((ring, index) => (
            <circle
              key={index}
              cx={ring.cx}
              cy={ring.cy}
              r={ring.r}
              strokeWidth={ring.width}
              opacity={ring.opacity}
            />
          ))}
        </g>
      </svg>

      <div className="relative z-10 grid h-[168px] w-[168px] place-items-center overflow-hidden rounded-full bg-gradient-to-br from-primary-container to-secondary sm:h-[188px] sm:w-[188px]">
        <LeaderPhoto
          member={member}
          className="transition-transform duration-500 group-hover/leader:scale-105"
        />
      </div>
    </div>
  );
}

export default function Leadership({ embedded = false }) {
  const [activeMember, setActiveMember] = useState(null);
  const triggerRef = useRef(null);
  const closeBio = useCallback(() => {
    setActiveMember(null);
    window.requestAnimationFrame(() => triggerRef.current?.focus());
  }, []);

  return (
    <section
      id="leadership"
      className={
        embedded
          ? "w-full pt-space-xl"
          : "w-full bg-surface-container-low px-margin-tablet py-space-2xl lg:px-margin-desktop"
      }
    >
      <div className="mx-auto max-w-6xl">
        <div className="max-w-3xl">
          <p className="font-label-eyebrow text-label-eyebrow uppercase tracking-widest text-secondary">
            Our Team
          </p>
          <h2 className="mt-space-sm font-headline-lg text-headline-lg-mobile text-primary tracking-tight lg:text-headline-lg">
            Our Leadership Team
          </h2>
          <p className="mt-space-sm font-body-lg text-body-lg text-on-surface-variant">
            Our team, each an expert in their field.
          </p>
        </div>

        <div className="mt-space-xl grid grid-cols-1 justify-items-center gap-x-gutter gap-y-space-xl sm:grid-cols-2 lg:grid-cols-3">
          {teamMembers.map((member) => (
            <article
              key={member.id}
              className="flex w-full max-w-[340px] flex-col items-center text-center"
            >
              <LeaderFigure member={member} />
              <h3 className="font-headline-sm text-headline-sm text-primary tracking-tight">
                {member.name}
              </h3>
              <p className="mt-2 max-w-[300px] font-body-sm text-body-sm text-on-surface-variant">
                {member.title}
              </p>
              <button
                className="mt-space-sm inline-flex items-center gap-1.5 border-b border-transparent pb-0.5 font-body-sm text-body-sm text-secondary transition-colors hover:border-current focus-visible:rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary"
                type="button"
                onClick={(event) => {
                  triggerRef.current = event.currentTarget;
                  setActiveMember(member);
                }}
              >
                Read Bio
                <svg
                  className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover/leader:translate-x-0.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </button>
            </article>
          ))}
        </div>
      </div>

      {activeMember && <TeamModal member={activeMember} onClose={closeBio} />}
    </section>
  );
}
