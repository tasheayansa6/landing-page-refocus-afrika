import { useEffect, useRef } from "react";
import { landingBody } from "./landingBody.js";

/** Public landing — same content as the Netlify page / syllabus program. No admin link. */
export default function Home() {
  const rootRef = useRef(null);
  const navigateRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const homeView = root.querySelector("#page-home");
    const registerView = root.querySelector("#page-register");
    const headerBtn = root.querySelector('header a[data-path="register"]');

    function navigateTo(route, push) {
      if (!homeView || !registerView) return;
      const isRegister =
        route === "register" ||
        route === "#/register" ||
        route === "/register";

      if (isRegister) {
        homeView.classList.add("hidden");
        registerView.classList.remove("hidden");
        if (headerBtn) {
          headerBtn.classList.remove(
            "bg-secondary-container",
            "hover:bg-primary-container"
          );
          headerBtn.classList.add("bg-primary", "text-on-primary");
        }
        if (push !== false) {
          window.history.pushState({ route: "register" }, "", "#/register");
        }
      } else {
        registerView.classList.add("hidden");
        homeView.classList.remove("hidden");
        if (headerBtn) {
          headerBtn.classList.remove("bg-primary", "text-on-primary");
          headerBtn.classList.add(
            "bg-secondary-container",
            "hover:bg-primary-container"
          );
        }
        if (push !== false) {
          window.history.pushState({ route: "home" }, "", "#/");
        }
      }
      window.scrollTo(0, 0);
    }

    navigateRef.current = navigateTo;

    function checkRoute() {
      const hash = window.location.hash || "";
      if (hash.includes("register")) navigateTo("register", false);
      else navigateTo("home", false);
    }

    function scrollToId(id) {
      const el = root.querySelector(`#${id}`);
      if (!el) return;
      const top =
        el.getBoundingClientRect().top + window.scrollY - 120; // banner + header
      window.scrollTo({ top, behavior: "smooth" });
    }

    function onClick(e) {
      const link = e.target.closest('a[data-path], a[href^="#/"]');
      if (!link || !root.contains(link)) return;
      const dataPath = link.getAttribute("data-path");
      const href = link.getAttribute("href") || "";
      if (
        (dataPath === "register" && href.startsWith("#")) ||
        href === "#/register" ||
        href === "/register"
      ) {
        e.preventDefault();
        navigateTo("register", true);
      } else if (
        dataPath === "home" ||
        href === "#/" ||
        href === "#page-home"
      ) {
        e.preventDefault();
        navigateTo("home", true);
      } else if (
        href.startsWith("#") &&
        ["programme", "curriculum", "portfolio", "contact"].some(
          (id) => href === `#${id}` || dataPath === id
        )
      ) {
        e.preventDefault();
        navigateTo("home", false);
        const id = href.replace("#", "") || dataPath;
        requestAnimationFrame(() => scrollToId(id));
      }
    }

    root.querySelectorAll("#pathway-chips .pathway-btn").forEach((button) => {
      button.addEventListener("click", () => {
        root.querySelectorAll("#pathway-chips .pathway-btn").forEach((btn) => {
          btn.classList.remove("bg-primary", "text-on-primary");
          btn.classList.add(
            "bg-surface-container-high",
            "text-on-surface-variant"
          );
        });
        button.classList.remove(
          "bg-surface-container-high",
          "text-on-surface-variant"
        );
        button.classList.add("bg-primary", "text-on-primary");
      });
    });

    const fullForm = root.querySelector("#full-cohort-register-form");
    const fullFormContainer = root.querySelector(
      "#full-register-form-container"
    );
    const fullSuccess = root.querySelector("#full-registration-success");
    function onSubmit(e) {
      e.preventDefault();
      if (fullFormContainer && fullSuccess) {
        fullFormContainer.classList.add("hidden");
        fullSuccess.classList.remove("hidden");
        fullSuccess.classList.add("flex");
      }
    }
    if (fullForm) fullForm.addEventListener("submit", onSubmit);

    // Mobile navigation (hamburger). Inline <script> tags inside
    // dangerouslySetInnerHTML never execute, so the toggle lives here.
    const navToggle = root.querySelector("#nav-toggle");
    const navMenu = root.querySelector("#nav-menu");
    const navIcon = navToggle
      ? navToggle.querySelector(".material-symbols-outlined")
      : null;
    const openClasses = [
      "flex",
      "flex-col",
      "md:flex-row",
      "md:static",
      "absolute",
      "top-full",
      "inset-x-0",
      "bg-surface",
      "z-40",
      "gap-2",
      "py-4",
      "px-6",
      "items-start",
      "shadow-lg",
      "h-auto",
    ];

    function setNav(open) {
      if (!navMenu) return;
      if (open) {
        navMenu.classList.remove("hidden", "h-full");
        navMenu.classList.add(...openClasses);
      } else {
        navMenu.classList.add("hidden", "h-full");
        navMenu.classList.remove(...openClasses);
      }
      if (navToggle) {
        navToggle.setAttribute("aria-expanded", open ? "true" : "false");
      }
      if (navIcon) navIcon.textContent = open ? "close" : "menu";
    }

    function onNavToggle(e) {
      e.preventDefault();
      e.stopPropagation();
      const isOpen = navToggle.getAttribute("aria-expanded") === "true";
      setNav(!isOpen);
    }

    function onNavMenuClick(e) {
      if (e.target.closest("a")) setNav(false);
    }

    function onDocumentClick(e) {
      if (!navMenu || navMenu.classList.contains("hidden")) return;
      if (navToggle && navToggle.contains(e.target)) return;
      if (navMenu.contains(e.target)) return;
      setNav(false);
    }

    function onKeyDown(e) {
      if (e.key === "Escape") setNav(false);
    }

    const desktopQuery = window.matchMedia("(min-width: 768px)");
    function onDesktopChange(e) {
      if (e.matches) setNav(false);
    }

    if (navToggle) navToggle.addEventListener("click", onNavToggle);
    if (navMenu) navMenu.addEventListener("click", onNavMenuClick);
    document.addEventListener("click", onDocumentClick);
    document.addEventListener("keydown", onKeyDown);
    if (desktopQuery.addEventListener) {
      desktopQuery.addEventListener("change", onDesktopChange);
    } else if (desktopQuery.addListener) {
      desktopQuery.addListener(onDesktopChange);
    }

    document.addEventListener("click", onClick);
    window.addEventListener("popstate", checkRoute);
    window.addEventListener("hashchange", checkRoute);
    checkRoute();

    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("popstate", checkRoute);
      window.removeEventListener("hashchange", checkRoute);
      if (fullForm) fullForm.removeEventListener("submit", onSubmit);
      if (navToggle) navToggle.removeEventListener("click", onNavToggle);
      if (navMenu) navMenu.removeEventListener("click", onNavMenuClick);
      document.removeEventListener("click", onDocumentClick);
      document.removeEventListener("keydown", onKeyDown);
      if (desktopQuery.removeEventListener) {
        desktopQuery.removeEventListener("change", onDesktopChange);
      } else if (desktopQuery.removeListener) {
        desktopQuery.removeListener(onDesktopChange);
      }
    };
  }, []);

  return (
    <>
      <a
        href="https://forms.gle/qarc3wcYPtWs9vjR6"
        data-path="register"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed top-0 inset-x-0 z-[60] flex items-center justify-center gap-2.5 bg-[#020026] text-white text-center text-xs sm:text-sm font-semibold tracking-wide px-3 py-2.5 hover:bg-[#0a0840] transition-colors"
      >
        <span
          className="inline-block w-2 h-2 rounded-full bg-[#e53935] shrink-0"
          aria-hidden="true"
        />
        <span>
          Register for 30-Day AI Literacy & Social Media Content Creation Program
        </span>
        <span className="shrink-0" aria-hidden="true">
          →
        </span>
      </a>
      <div ref={rootRef} dangerouslySetInnerHTML={{ __html: landingBody }} />
    </>
  );
}
