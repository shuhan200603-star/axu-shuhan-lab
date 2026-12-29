const CACHE_NAME = "axu-shuhan-lab-v29";
const APP_SHELL = [
  "./",
  "./index.html",
  "./styles.css",
  "./script.js?v=29",
  "./chat-files.js?v=24",
  "./night-talk.css?v=29",
  "./art/lake.webp",
  "./art/lake-tall.webp",
  "./manifest.webmanifest",
  "./fonts/noto-serif-sc.css",
  "./fonts/lxgw-wenkai.css",
  "./fonts/smiley-sans.css",
  "./icons/lab-icon.svg",
  "./icons/lab-icon-192.png",
  "./icons/lab-icon-512.png",
  "./fonts/CormorantGaramond-SemiBold.woff2",
  "./fonts/CormorantGaramond-Bold.woff2",
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL.map((url) => new Request(url, { cache: "reload" })))));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((key) => key.startsWith("axu-shuhan-lab-v") && key !== CACHE_NAME).map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  const requestUrl = new URL(event.request.url);
  if (requestUrl.origin !== self.location.origin) return;

  if (event.request.mode === "navigate") {
    if (requestUrl.search || !["/", "/index.html"].includes(requestUrl.pathname)) return;
    // GitHub Pages 让浏览器把页面留 10 分钟；每次都去问一声有没有新的，免得刚发布时还打开旧版
    event.respondWith(
      fetch(event.request.url, { cache: "no-cache", credentials: "same-origin" })
        .then((response) => {
          if (!response.ok || response.redirected) return response;
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put("./index.html", copy));
          return response;
        })
        .catch(() => caches.match("./index.html")),
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then(
      (cached) =>
        cached ||
        fetch(event.request).then((response) => {
          if (!response.ok || response.redirected) return response;
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          return response;
        }),
    ),
  );
});
