import { useLayoutEffect } from "react";

export function useScrollReveal() {
  useLayoutEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    document.documentElement.classList.add("motion-ready");

    elements.forEach((element) => {
      const delay = Number(element.dataset.delay ?? 0);
      element.style.setProperty("--reveal-delay", `${Math.max(0, Math.min(delay, 220))}ms`);
    });

    const revealAllInOrAboveViewport = () => {
      const cutoff = window.innerHeight + 360;
      elements.forEach((element) => {
        if (element.classList.contains("is-visible")) return;
        const rect = element.getBoundingClientRect();
        if (rect.top < cutoff) {
          element.classList.add("is-visible");
        }
      });
    };

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return () => document.documentElement.classList.remove("motion-ready");
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0, rootMargin: "360px 0px 360px 0px" },
    );

    revealAllInOrAboveViewport();
    elements.forEach((element) => {
      if (!element.classList.contains("is-visible")) {
        observer.observe(element);
      }
    });

    window.addEventListener("scroll", revealAllInOrAboveViewport, { passive: true });
    window.addEventListener("hashchange", revealAllInOrAboveViewport);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", revealAllInOrAboveViewport);
      window.removeEventListener("hashchange", revealAllInOrAboveViewport);
      document.documentElement.classList.remove("motion-ready");
    };
  }, []);
}
