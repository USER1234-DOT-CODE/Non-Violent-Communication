"use client";

import { useEffect } from "react";

/**
 * Registers the offline service worker (public/sw.js) in production builds,
 * so lessons and the feelings/needs reference keep working without a connection.
 */
export function ServiceWorkerRegister() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register("/sw.js").catch(() => {
      // Offline support is a bonus; the app works without it.
    });
  }, []);
  return null;
}
