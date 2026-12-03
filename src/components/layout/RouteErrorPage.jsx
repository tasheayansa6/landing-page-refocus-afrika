import { isRouteErrorResponse, Link, useRouteError } from "react-router-dom";

export default function RouteErrorPage() {
  const error = useRouteError();

  const status = isRouteErrorResponse(error) ? error.status : 500;
  const message = isRouteErrorResponse(error)
    ? error.statusText
    : error instanceof Error
      ? error.message
      : "An unexpected error occurred.";

  return (
    <div className="min-h-screen bg-surface text-on-surface flex items-center justify-center px-6">
      <div className="max-w-lg text-center">
        <p className="font-label-eyebrow text-label-eyebrow text-secondary uppercase tracking-widest mb-3">
          Error {status}
        </p>
        <h1 className="font-headline-lg text-headline-lg-mobile text-primary mb-3">
          Something went wrong.
        </h1>
        <p className="font-body-md text-body-md text-on-surface-variant mb-6">{message}</p>
        <Link
          to="/"
          className="inline-flex items-center justify-center bg-secondary-container text-on-secondary font-label-button text-label-button uppercase px-8 py-3.5 rounded-full hover:bg-primary transition-colors"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
