import { Link } from "react-router-dom";
import { footerExploreLinks, REGISTRATION_URL } from "../../data/site";

export default function Footer() {
  return (
    <footer
      id="contact"
      className="w-full bg-primary-container text-on-primary-container relative mt-space-2xl"
    >
      <div className="w-full h-2 text-secondary-container/40 overflow-hidden">
        <svg
          className="w-full h-2 fill-none stroke-current stroke-1"
          preserveAspectRatio="none"
          viewBox="0 0 1200 4"
        >
          <path d="M0,2 Q300,0 600,2 T1200,2" />
        </svg>
      </div>

      <div className="w-full px-margin-tablet py-space-2xl lg:px-margin-desktop">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-space-lg">
          <div className="md:col-span-1 lg:col-span-5">
            <div className="flex items-center gap-space-sm mb-space-sm">
              <div className="w-3 h-5 bg-secondary-container rounded-xs" />
              <div className="flex flex-col">
                <span className="font-label-eyebrow text-label-eyebrow tracking-widest text-secondary-container uppercase">
                  Ethiopian Youth AI
                </span>
                <span className="font-body-sm text-body-sm tracking-tight text-on-primary-container font-semibold">
                  Empowerment Initiative
                </span>
              </div>
            </div>
            <p className="font-body-md text-body-md text-on-primary-container/90 max-w-sm mb-space-md">
              30-Day AI Literacy & Social Media Content Creation — 12 live instructor-led sessions
              across four instructional weeks, ending in a portfolio-based assessment.
            </p>
            <a
              className="inline-flex items-center justify-center gap-2 bg-secondary-container text-on-secondary font-label-button text-label-button uppercase px-space-md py-space-sm rounded-full transition-colors hover:bg-on-tertiary hover:text-primary-container"
              href={REGISTRATION_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Register for the cohort <span aria-hidden="true">→</span>
            </a>
          </div>

          <div className="md:col-span-1 lg:col-span-4">
            <h3 className="font-label-eyebrow text-label-eyebrow uppercase tracking-widest text-secondary-container mb-space-sm">
              Programme at a glance
            </h3>
            <ul className="flex flex-col gap-2 font-body-sm text-body-sm text-on-primary-container/90">
              <li>12 live sessions · 24 instructional hours</li>
              <li>Four instructional weeks · Mon / Wed / Thu</li>
              <li>Virtual instructor-led with local lab facilitation</li>
              <li>Portfolio-based assessment out of 100</li>
              <li>Working draft · no start date assigned</li>
            </ul>
          </div>

          <div className="md:col-span-2 lg:col-span-3">
            <h3 className="font-label-eyebrow text-label-eyebrow uppercase tracking-widest text-secondary-container mb-space-sm">
              Explore
            </h3>
            <ul className="flex flex-col gap-2 font-body-sm text-body-sm">
              {footerExploreLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    className="text-on-primary-container/90 hover:text-on-tertiary transition-colors"
                    to={link.to}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  className="text-on-primary-container/90 hover:text-on-tertiary transition-colors"
                  href={REGISTRATION_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Cohort Registration
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="max-w-6xl mx-auto mt-space-lg pt-space-md border-t border-on-primary-container/15 flex flex-col md:flex-row items-center justify-between gap-space-sm text-center md:text-left">
          <span className="font-body-sm text-body-sm text-on-primary-container/80">
            © {new Date().getFullYear()} Ethiopian Youth AI Empowerment Initiative. All rights
            reserved.
          </span>
          <div className="flex items-center gap-space-md font-body-sm text-body-sm">
            <Link
              className="text-on-primary-container/90 hover:text-on-tertiary transition-colors"
              to="/#contact"
            >
              Privacy & Safeguarding
            </Link>
            <Link
              className="text-on-primary-container/90 hover:text-on-tertiary transition-colors"
              to="/#contact"
            >
              Secretariat Inquiries
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
