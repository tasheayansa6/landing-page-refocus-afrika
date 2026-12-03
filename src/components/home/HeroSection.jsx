import { REGISTRATION_URL } from "../../data/site";
import Leadership from "./Leadership";

export default function HeroSection() {
  return (
    <>
      <section className="w-full px-margin-tablet lg:px-margin-desktop pt-space-lg pb-space-2xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-desktop items-center">
          <div className="lg:col-span-7 flex flex-col items-start">
            <span className="font-label-eyebrow text-label-eyebrow tracking-widest text-secondary uppercase mb-space-sm flex items-center gap-2">
              <span className="w-5 h-px bg-secondary"></span> A NATIONAL YOUTH AI &amp; CREATIVE
              SKILLS PROGRAM
            </span>
            <h1 className="font-display-hero text-headline-lg-mobile lg:text-display-hero text-primary tracking-tight mb-space-sm">
              Ethiopian Youth AI Empowerment Initiative
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant font-medium mb-space-md max-w-2xl">
              30-Day AI Literacy &amp; Social Media Content Creation Program{" "}
              <span className="text-secondary">·</span> Youth ages 16–25
            </p>
            <div className="flex flex-col gap-space-xs mb-space-md">
              <div className="flex items-center gap-space-sm">
                <span className="w-2 h-2 rounded-full bg-secondary-container"></span>
                <span className="font-body-md text-body-md text-primary font-medium">
                  Practical AI skills for youth
                </span>
              </div>
              <div className="flex items-center gap-space-sm">
                <span className="w-2 h-2 rounded-full bg-secondary-container"></span>
                <span className="font-body-md text-body-md text-primary font-medium">
                  Social media content creation with purpose
                </span>
              </div>
              <div className="flex items-center gap-space-sm">
                <span className="w-2 h-2 rounded-full bg-secondary-container"></span>
                <span className="font-body-md text-body-md text-primary font-medium">
                  One portfolio. Real creative confidence.
                </span>
              </div>
            </div>
            <div className="py-space-sm my-space-xs border-y border-outline-variant/35 w-full">
              <p className="font-headline-sm italic text-on-surface-variant text-body-lg">
                “Equipping Ethiopian youth with AI literacy, responsible digital habits, and a
                complete content portfolio in 30 days.”
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-space-md mt-space-md mb-space-lg">
              <a
                className="inline-flex items-center justify-center bg-secondary-container text-on-secondary font-label-button text-label-button tracking-wider uppercase px-8 py-3.5 rounded-full hover:bg-primary transition-colors"
                href={REGISTRATION_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Register Now →
              </a>
              <a
                className="inline-flex items-center justify-center border border-primary text-primary font-label-button text-label-button uppercase px-7 py-3 rounded-full hover:bg-primary hover:text-on-primary transition-all"
                href="#curriculum"
              >
                Explore Curriculum ↓
              </a>
            </div>
            <div className="inline-flex flex-wrap items-center gap-x-3 gap-y-1.5 py-2 px-4 rounded-full bg-surface-container-high/60 text-on-surface-variant font-body-sm text-body-sm">
              <span>4 Weeks</span>
              <span className="text-secondary">•</span>
              <span>12 Live Sessions</span>
              <span className="text-secondary">•</span>
              <span>24 Instructional Hours</span>
              <span className="text-secondary">•</span>
              <span>Mon / Wed / Thu</span>
              <span className="text-secondary">•</span>
              <span className="font-semibold text-primary">Hybrid &amp; Regional Lab Delivery</span>
            </div>
          </div>
          <div className="lg:col-span-5 relative mt-space-lg lg:mt-0">
            <div className="absolute -top-3 -left-3 w-6 h-6 border-t-2 border-l-2 border-secondary z-10 pointer-events-none"></div>
            <div className="absolute -top-3 -right-3 w-6 h-6 border-t-2 border-r-2 border-secondary z-10 pointer-events-none"></div>
            <div className="absolute -bottom-3 -left-3 w-6 h-6 border-b-2 border-l-2 border-secondary z-10 pointer-events-none"></div>
            <div className="absolute -bottom-3 -right-3 w-6 h-6 border-b-2 border-r-2 border-secondary z-10 pointer-events-none"></div>
            <div className="relative overflow-hidden bg-primary-container">
              <video
                className="w-full aspect-[4/3] object-cover filter contrast-105"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                aria-label="Young African students learning together"
              >
                <source src="/video.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        </div>
        <Leadership embedded />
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
