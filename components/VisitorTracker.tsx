"use client";

import { useEffect } from "react";

export default function VisitorTracker() {
  useEffect(() => {
    // Prevent tracking on local development if needed, or allow for testing
    // To avoid spamming on every refresh or internal navigation, we use sessionStorage
    const sessionKey = "portfolio_session_tracked";
    if (sessionStorage.getItem(sessionKey)) {
      return;
    }

    const trackVisit = async () => {
      try {
        const payload = {
          hostname: window.location.hostname,
          pathname: window.location.pathname,
          search: window.location.search,
          referrer: document.referrer || "Direct / Bookmark",
          screen: `${window.screen.width}x${window.screen.height}`,
          viewport: `${window.innerWidth}x${window.innerHeight}`,
          language: navigator.language,
          timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        };

        const response = await fetch("/api/track", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
          keepalive: true,
        });

        if (response.ok) {
          sessionStorage.setItem(sessionKey, "true");
        }
      } catch (err) {
        // Silently fail so visitor experience is completely unaffected
        console.debug("Tracking skipped or failed:", err);
      }
    };

    trackVisit();
  }, []);

  return null;
}
