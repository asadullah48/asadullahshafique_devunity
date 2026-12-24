"use client";

import { useEffect } from "react";

/** Homepage sections that moved on 2026-12-24. Old shared links must still land. */
const MOVED: Record<string, string> = {
  "#agent-toolkit": "/how-i-build-agents",
  "#agent-trace": "/how-i-build-agents",
  "#evidence": "/how-i-build-agents",
  "#connect-mcp": "/how-i-build-agents",
  "#hackathons": "/projects",
  "#marketing": "/marketing",
  "#open-source": "/projects",
};

/** Resolve skipped section layouts before navigating to a nested anchor.
 * Placeholder heights are useful on first load, but must not move a requested
 * destination after it has been scrolled into view. Keep sections laid out
 * after the first jump so later expansion cannot undo that navigation.
 */
function navigateToAnchor(hash: string) {
  let id: string;
  try {
    id = decodeURIComponent(hash.slice(1));
  } catch {
    return false;
  }
  const target = document.getElementById(id);
  if (!target) return false;
  document.querySelector<HTMLElement>(".portfolio-home")?.setAttribute("data-anchor-navigation", "true");
  // scrollIntoView forces layout with the real section heights, not estimates.
  target.scrollIntoView({ block: "start", behavior: "instant" });
  return true;
}

export default function AnchorSettle() {
  useEffect(() => {
    const fromHash = () => {
      const { pathname } = window.location;
      let { hash } = window.location;
      if (navigateToAnchor(hash)) return;
      try {
        hash = decodeURIComponent(hash);
      } catch {
        return;
      }
      if (pathname !== "/" && pathname !== "/ar") return;
      // The Discord section is gone; the contact section carries the invite.
      if (hash === "#discord") navigateToAnchor("#contact");
      else if (MOVED[hash]) {
        window.location.replace(`${pathname === "/ar" ? "/ar" : ""}${MOVED[hash]}${hash}`);
      }
    };
    const onClick = (event: MouseEvent) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
      const hash = link?.getAttribute("href");
      if (!hash || link?.hasAttribute("download") || (link?.target && link.target !== "_self")) return;
      if (!navigateToAnchor(hash)) return;
      // Handle the jump once; Next Link and native smooth scrolling must not
      // start a second scroll using the old placeholder geometry.
      event.preventDefault();
      if (window.location.hash !== hash) window.history.pushState(null, "", hash);
    };

    fromHash();
    document.addEventListener("click", onClick, true);
    window.addEventListener("hashchange", fromHash);
    window.addEventListener("popstate", fromHash);
    // Signals that the navigation handlers are attached, rather than relying
    // on network-idle as a proxy for React hydration.
    document.documentElement.dataset.anchorNavigationReady = "true";
    return () => {
      delete document.documentElement.dataset.anchorNavigationReady;
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("hashchange", fromHash);
      window.removeEventListener("popstate", fromHash);
    };
  }, []);

  return null;
}
