/*
 * Heartwise offline helper (service worker).
 *
 * In plain words: this small file is saved on the person's device and lets the
 * lessons, the "Help now" tools and the reference pages keep working when the
 * internet is weak or gone. It does NOT cache the AI practice partner (anything
 * under /api/), because that needs a connection.
 *
 * What it does:
 *  - When first installed, it saves a copy of the main pages listed in PRECACHE.
 *  - Page visits try the internet first and save a copy; with no internet it
 *    shows the saved copy, or the friendly /offline page.
 *  - App code, fonts and images are kept on the device so they load fast.
 *  - Old saved copies are deleted when a new version is installed.
 *
 * How to bump the version (do this whenever the saved pages or app code change
 * in a way that should replace what people already have):
 *  - Change CACHE_VERSION below, for example "v1" to "v2".
 *  - To add or remove a page that works offline, edit the PRECACHE list.
 *  - Nothing else is needed. The browser notices the changed file and updates.
 */

const CACHE_VERSION = "v2";
const CACHE_NAME = `heartwise-offline-${CACHE_VERSION}`;
const OFFLINE_URL = "/offline";

// Pages saved on install so they work without a connection.
const PRECACHE = [
  "/",
  OFFLINE_URL,
  "/tools",
  "/tools/calm",
  "/reference",
  "/reference/feelings",
  "/reference/needs",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      // One URL at a time, so one failed page does not stop the rest.
      for (const url of PRECACHE) {
        try {
          await cache.addAll([url]);
        } catch {
          // Skip this page; it will be saved the next time someone visits it.
        }
      }
      await self.skipWaiting();
    })()
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      // Delete saved copies from older versions.
      const names = await caches.keys();
      await Promise.all(
        names
          .filter((name) => name.startsWith("heartwise-offline-") && name !== CACHE_NAME)
          .map((name) => caches.delete(name))
      );
      await self.clients.claim();
    })()
  );
});

function isCacheable(response) {
  return response && response.ok && response.type === "basic";
}

// Page visits: internet first, then the saved copy, then the offline page.
async function networkFirstNavigation(request) {
  const cache = await caches.open(CACHE_NAME);
  try {
    const response = await fetch(request);
    if (isCacheable(response)) {
      cache.put(request, response.clone());
    }
    return response;
  } catch {
    const saved = await cache.match(request);
    if (saved) return saved;
    const offline = await cache.match(OFFLINE_URL);
    if (offline) return offline;
    return new Response("You are offline.", {
      status: 503,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }
}

// Code, fonts and images: use the saved copy if there is one, otherwise fetch and save.
async function cacheFirst(request) {
  const cache = await caches.open(CACHE_NAME);
  const saved = await cache.match(request);
  if (saved) return saved;
  try {
    const response = await fetch(request);
    if (isCacheable(response)) {
      cache.put(request, response.clone());
    }
    return response;
  } catch {
    return new Response("", { status: 504 });
  }
}

// Other same-origin requests: show the saved copy now, refresh it in the background.
async function staleWhileRevalidate(request) {
  const cache = await caches.open(CACHE_NAME);
  const saved = await cache.match(request);
  const refresh = fetch(request)
    .then((response) => {
      if (isCacheable(response)) {
        cache.put(request, response.clone());
      }
      return response;
    })
    .catch(() => null);
  if (saved) return saved;
  const fresh = await refresh;
  return fresh || new Response("", { status: 504 });
}

self.addEventListener("fetch", (event) => {
  const request = event.request;

  // Only GET requests can be saved.
  if (request.method !== "GET") return;

  const url = new URL(request.url);

  // Never handle or save requests to other websites.
  if (url.origin !== self.location.origin) return;

  // Never save AI calls.
  if (url.pathname.startsWith("/api/")) return;

  // Leave Next.js in-app page data (RSC) to the network, so a new version never mixes with old cached data.
  if (url.searchParams.has("_rsc") || request.headers.get("RSC") === "1") return;

  if (request.mode === "navigate") {
    event.respondWith(networkFirstNavigation(request));
    return;
  }

  if (
    url.pathname.startsWith("/_next/static/") ||
    request.destination === "font" ||
    request.destination === "image"
  ) {
    event.respondWith(cacheFirst(request));
    return;
  }

  event.respondWith(staleWhileRevalidate(request));
});
