import { Link } from "react-router-dom";
import SiteShell from "../components/layout/SiteShell";
import RegistrationForm from "../components/register/RegistrationForm";

export default function RegisterPage() {
  return (
    <SiteShell>
      <div className="w-full px-margin-tablet lg:px-margin-desktop py-space-xl">
        <div className="max-w-4xl mx-auto flex flex-col items-start">
          <div className="mb-space-md">
            <Link
              to="/"
              className="inline-flex items-center gap-2 font-label-button text-label-button uppercase text-secondary hover:text-primary transition-colors py-1"
            >
              <span className="material-symbols-outlined text-base">arrow_back</span>
              Back to Home
            </Link>
          </div>

          <div className="w-full mb-space-lg">
            <span className="font-label-eyebrow text-label-eyebrow text-secondary uppercase tracking-widest flex items-center gap-2 mb-space-xs">
              <span className="w-4 h-px bg-secondary" /> REGISTRATION / ETHIOPIAN YOUTH AI
              INITIATIVE
            </span>
            <h1 className="font-display-hero text-headline-lg-mobile lg:text-headline-lg text-primary tracking-tight mb-space-xs">
              Join the 30-Day Cohort
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
              Create your profile and tell us how you'd like to learn. A practical 4-week hybrid
              learning experience for Ethiopian youth ages 16–25. Zero tuition for admitted
              candidates.
            </p>
          </div>

          <div className="w-full mb-space-lg overflow-hidden rounded-lg">
            <img
              src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1600&q=80"
              alt="Hands typing on a laptop during digital learning"
              className="w-full h-48 object-cover rounded-lg"
            />
          </div>

          <div className="w-full bg-surface-container-low p-6 sm:p-8 rounded-lg border border-outline-variant/35">
            <RegistrationForm />
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
