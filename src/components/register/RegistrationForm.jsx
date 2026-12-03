import { useState } from "react";
import { Link } from "react-router-dom";

const fieldClasses =
  "w-full px-3.5 py-2.5 rounded bg-surface border border-outline-variant/35 text-on-surface text-sm focus:outline-none focus:border-secondary";
const labelClasses = "block font-label-button text-xs uppercase text-primary font-semibold mb-1";

export default function RegistrationForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="text-center py-8 flex flex-col items-center gap-4">
        <div className="w-14 h-14 rounded-full bg-secondary-container/20 text-secondary-container flex items-center justify-center mx-auto">
          <span className="material-symbols-outlined text-3xl">check_circle</span>
        </div>
        <h4 className="font-headline-sm text-2xl text-primary font-bold">Application Received</h4>
        <p className="font-body-md text-on-surface-variant text-base max-w-md mx-auto">
          Thank you — your registration has been received. Our team will be in touch within 48–72
          hours via email and WhatsApp with your cohort access packet.
        </p>
        <Link
          to="/"
          className="inline-flex items-center justify-center bg-primary text-on-primary font-label-button text-xs tracking-wider uppercase px-7 py-3 rounded-full hover:bg-secondary-container transition-colors mt-2"
        >
          ← Return to main overview
        </Link>
      </div>
    );
  }

  return (
    <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={labelClasses} htmlFor="full-reg-fullname">
            Full Name *
          </label>
          <input
            required
            id="full-reg-fullname"
            name="fullName"
            type="text"
            placeholder="e.g. Almaz Tadesse"
            className={fieldClasses}
            autoComplete="name"
          />
        </div>
        <div>
          <label className={labelClasses} htmlFor="full-reg-age">
            Age Band *
          </label>
          <select
            required
            id="full-reg-age"
            name="age"
            defaultValue="19-25"
            className={fieldClasses}
          >
            <option value="16-18">16–18 (Secondary Student / Sandbox Track)</option>
            <option value="19-25">19–25 (University / Early Career Track)</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={labelClasses} htmlFor="full-reg-email">
            Email Address *
          </label>
          <input
            required
            id="full-reg-email"
            name="email"
            type="email"
            placeholder="almaz@example.com"
            className={fieldClasses}
            autoComplete="email"
          />
        </div>
        <div>
          <label className={labelClasses} htmlFor="full-reg-phone">
            Phone / WhatsApp (+251) *
          </label>
          <input
            required
            id="full-reg-phone"
            name="phone"
            type="tel"
            placeholder="+251 9..."
            className={fieldClasses}
            autoComplete="tel"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={labelClasses} htmlFor="full-reg-location">
            City / Region & Preferred Hub *
          </label>
          <select
            required
            id="full-reg-location"
            name="location"
            defaultValue="addis"
            className={fieldClasses}
          >
            <option value="addis">Addis Ababa (Kilinto Tech Precinct)</option>
            <option value="hawassa">Hawassa / Sidama Regional Hub</option>
            <option value="adama">Adama / Oromia Digital Hub</option>
            <option value="dire-dawa">Dire Dawa Innovation Hub</option>
            <option value="bahir-dar">Bahir Dar / Amhara Hub</option>
            <option value="mekelle">Mekelle / Tigray Regional Hub</option>
            <option value="online">Virtual / Regional Remote Synchronous</option>
          </select>
        </div>
        <div>
          <label className={labelClasses} htmlFor="full-reg-device">
            Device Access *
          </label>
          <select
            required
            id="full-reg-device"
            name="device"
            defaultValue="smartphone"
            className={fieldClasses}
          >
            <option value="smartphone">Android / iOS Smartphone</option>
            <option value="laptop">Laptop / Personal Computer</option>
            <option value="both">Both Smartphone & Computer</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={labelClasses} htmlFor="full-reg-referral">
            Referral Source
          </label>
          <select
            id="full-reg-referral"
            name="referral"
            defaultValue="telegram"
            className={fieldClasses}
          >
            <option value="telegram">Telegram Community Channel</option>
            <option value="university">University / High School Notice</option>
            <option value="regional-hub">Regional Innovation Hub</option>
            <option value="friend">Friend or Alumni Recommendation</option>
            <option value="social">Social Media (TikTok / X / LinkedIn)</option>
          </select>
        </div>
        <div>
          <label className={labelClasses} htmlFor="full-reg-statement">
            Motivation Statement (1-2 sentences) *
          </label>
          <textarea
            required
            id="full-reg-statement"
            name="statement"
            rows="3"
            placeholder="Share the stories or digital work you aim to create..."
            className={fieldClasses}
          />
        </div>
      </div>

      <div className="p-3.5 bg-surface rounded border-l-2 border-secondary flex flex-col gap-2">
        <label className="flex items-start gap-2 text-xs text-on-surface cursor-pointer">
          <input
            required
            name="guardianConsent"
            type="checkbox"
            className="mt-0.5 rounded text-secondary-container focus:ring-0"
          />
          <span className="leading-relaxed">
            <strong className="text-primary font-semibold">Guardian & Ethical Consent:</strong> I
            confirm compliance with the National Youth Digital Charter. Applicants aged 16–18
            participate with guardian awareness in sandboxed AI environments.
          </span>
        </label>
        <label className="flex items-start gap-2 text-xs text-on-surface cursor-pointer">
          <input
            required
            name="ethicsConsent"
            type="checkbox"
            className="mt-0.5 rounded text-secondary-container focus:ring-0"
          />
          <span className="leading-relaxed">
            <strong className="text-primary font-semibold">
              Sovereign Data Privacy & AI Ethics:
            </strong>{" "}
            I agree to ethical attribution and safe AI generation principles. Zero commercial data
            harvesting.
          </span>
        </label>
      </div>

      <div className="mt-2 flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-outline-variant/35">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-on-surface-variant hover:text-primary font-label-button text-xs uppercase transition-colors py-2 px-3"
        >
          <span className="material-symbols-outlined text-base">arrow_back</span>
          Back to Home
        </Link>
        <button
          type="submit"
          className="w-full sm:w-auto inline-flex items-center justify-center bg-secondary-container text-on-secondary font-label-button text-xs tracking-wider uppercase px-8 py-3 rounded-full hover:bg-primary transition-colors font-semibold"
        >
          Submit Cohort Application →
        </button>
      </div>
    </form>
  );
}
