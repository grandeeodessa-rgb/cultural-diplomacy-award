/* Орденська планка: проста робота без мережі. Сторінка — спершу з мережі, зображення — з кешу. */
var C = "planka-v20";
var SHELL = ["./", "manifest.json", "icon-192.png", "icon-512.png", "apple-touch-icon.png", "i/znak.webp", "i/dyplom.webp", "i/dyplom-velich.webp", "i/medal-mytets-kolodka.webp", "i/posvidchennia-mytets.webp", "i/arkadiia.webp",
  "../assets/starsky.js", "../assets/stone-sparkle.js"];
self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(C).then(function (c) { return c.addAll(SHELL); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k.indexOf("planka-") === 0 && k !== C; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener("fetch", function (e) {
  var r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || u.origin !== location.origin || u.pathname.indexOf("/planka/") < 0 && !/\/assets\/(starsky|stone-sparkle|jewel3d)\.js$|\/(orden-3d|3d|3d-disk|3d-embassy|3d-premiia)\/[\w.\/]+$/.test(u.pathname)) return;
  if (r.mode === "navigate" || /\.(html|json)$/.test(u.pathname) || u.pathname.slice(-1) === "/") {
    e.respondWith(fetch(r, { cache: "no-cache" }).then(function (res) { var cp = res.clone(); caches.open(C).then(function (c) { c.put(r, cp); }); return res; })
      .catch(function () { return caches.match(r, { ignoreSearch: true }); }));
    return;
  }
  e.respondWith(caches.match(r).then(function (m) {
    return m || fetch(r).then(function (res) { var cp = res.clone(); caches.open(C).then(function (c) { c.put(r, cp); }); return res; });
  }));
});
