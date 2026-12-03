import { useState, useRef, useEffect, useCallback } from "react";
import { teamMembers, haloRings } from "../data";

function TeamModal({ member, onClose }) {
  const closeRef = useRef(null);
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    function handleKeyDown(event) {
      if (event.key === "Escape") onClose();
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="av3-modal"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="av3-modal-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="teamModalTitle"
      >
        <button
          ref={closeRef}
          className="av3-modal-close"
          type="button"
          aria-label="Close bio"
          onClick={onClose}
        >
          ×
        </button>
        <p className="av3-kicker">Our Team</p>
        <div className="av3-modal-grid">
          <div className="av3-modal-photo">
            {member.image ? (
              <img src={member.image} alt={member.alt} loading="lazy" decoding="async" />
            ) : (
              <span className="av3-leader-initials" aria-hidden="true">
                {member.initials}
              </span>
            )}
          </div>
          <div className="av3-modal-copy">
            <h2 id="teamModalTitle">{member.name}</h2>
            <p className="av3-modal-role">{member.title}</p>
            {member.quote && <blockquote>{member.quote}</blockquote>}
            {member.bio.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function LeaderFigure({ member }) {
  return (
    <div className="av3-leader-figure" style={{ "--leader-ring": member.ring }}>
      <svg className="av3-leader-halo" viewBox="0 0 240 240" aria-hidden="true" focusable="false">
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
      <div className="av3-leader-photo">
        {member.image ? (
          <img src={member.image} alt={member.alt} loading="lazy" decoding="async" />
        ) : (
          <span className="av3-leader-initials" aria-hidden="true">
            {member.initials}
          </span>
        )}
      </div>
    </div>
  );
}

export default function Leadership() {
  const [activeMember, setActiveMember] = useState(null);
  const triggerRef = useRef(null);
  const closeBio = useCallback(() => {
    setActiveMember(null);
    window.requestAnimationFrame(() => triggerRef.current?.focus());
  }, []);

  return (
    <section className="av3-section av3-leadership" id="leadership">
      <div className="av3-shell">
        <div className="av3-leadership-heading">
          <p className="av3-kicker">Our Team</p>
          <h2>Our Leadership Team</h2>
          <p className="av3-leader-subtitle">Our team, each an expert in their field.</p>
        </div>
        <div className="av3-leader-grid">
          {teamMembers.map((member) => (
            <article className="av3-leader-card" key={member.id}>
              <LeaderFigure member={member} />
              <h3>{member.name}</h3>
              <p className="av3-leader-role">{member.title}</p>
              <button
                className="av3-leader-link"
                type="button"
                onClick={(event) => {
                  triggerRef.current = event.currentTarget;
                  setActiveMember(member);
                }}
              >
                Read Bio
                <svg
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
