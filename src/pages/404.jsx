import { Link } from "react-router-dom";
import SiteShell from "../components/layout/SiteShell";

export default function NotFoundPage() {
  return (
    <SiteShell>
      <div className="w-full px-margin-tablet lg:px-margin-desktop py-space-2xl">
        <div className="max-w-2xl mx-auto text-center flex flex-col items-center">
          <span className="font-label-eyebrow text-label-eyebrow text-secondary uppercase tracking-widest mb-space-sm">
            404 · Page Not Found
          </span>
          <h1 className="font-display-hero text-headline-lg-mobile lg:text-headline-lg text-primary tracking-tight mb-space-sm">
            This page has not been published yet.
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant mb-space-lg">
            The link may be outdated, or the page may have moved. Head back to the programme
            overview to continue exploring.
          </p>
          <Link
            to="/"
            className="inline-flex items-center justify-center bg-secondary-container text-on-secondary font-label-button text-label-button uppercase px-8 py-3.5 rounded-full hover:bg-primary transition-colors"
          >
            Back to Home →
          </Link>
        </div>
      </div>
    </SiteShell>
  );
}
