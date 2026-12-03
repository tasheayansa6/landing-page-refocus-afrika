import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/** Scrolls to the hash target after navigation, or to the top on a new page. */
export default function ScrollToHash() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: "auto" });
      return undefined;
    }

    const target = document.getElementById(decodeURIComponent(hash.slice(1)));
    if (!target) return undefined;

    const frame = requestAnimationFrame(() => {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    return () => cancelAnimationFrame(frame);
  }, [pathname, hash]);

  return null;
}
