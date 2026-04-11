"use client";

import { useLayoutEffect } from "react";

// Disable browser scroll restoration on reload so the page always loads at the top.
// Without this, Chrome/Safari restore the previous scroll position on same-URL reloads,
// which causes the page to appear to "load down" after iterative dev refreshes.
export default function ScrollRestore() {
  useLayoutEffect(() => {
    if (typeof window !== "undefined" && "scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
      window.scrollTo(0, 0);
    }
  }, []);
  return null;
}
