"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

/** Checks for a decision while the page is open, so approval shows up without a reload. */
export function RefreshWhileWaiting({ seconds = 20 }: { seconds?: number }) {
  const router = useRouter();

  useEffect(() => {
    const timer = setInterval(() => {
      if (document.visibilityState === "visible") router.refresh();
    }, seconds * 1000);
    return () => clearInterval(timer);
  }, [router, seconds]);

  return null;
}
