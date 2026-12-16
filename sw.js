/* Phil-Zen — service worker (installation Android et lecture hors ligne)
   Changer VERSION à chaque mise en ligne pour rafraîchir le cache. */
"use strict";

var VERSION = "phil-zen-v6";
var FICHIERS = [
  "/",
  "/index.html",
  "/reiki.html",
  "/soins-reiki.html",
  "/initiations-reiki.html",
  "/reiki-animaux.html",
  "/reiki-nature.html",
  "/livres.html",
  "/boutique-ags.html",
  "/contact.html",
  "/mentions-legales.html",
  "/404.html",
  "/assets/css/style.css",
  "/assets/js/main.js",
  "/assets/img/logo-horizontal.svg",
  "/assets/img/logo-blanc.svg",
  "/assets/img/icon-192.png",
  "/assets/img/livre-reiki-chemin-de-vie.jpg",
  "/assets/fonts/quicksand-latin-400-normal.woff2",
  "/assets/fonts/quicksand-latin-500-normal.woff2",
  "/assets/fonts/quicksand-latin-600-normal.woff2",
  "/assets/fonts/cormorant-garamond-latin-400-normal.woff2",
  "/assets/fonts/cormorant-garamond-latin-400-italic.woff2",
  "/assets/fonts/cormorant-garamond-latin-500-normal.woff2",
  "/assets/fonts/cormorant-garamond-latin-600-normal.woff2"
];

self.addEventListener("install", function (e) {
  e.waitUntil(
    caches.open(VERSION)
      .then(function (cache) { return cache.addAll(FICHIERS); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys()
      .then(function (cles) {
        return Promise.all(cles.filter(function (c) { return c !== VERSION; })
          .map(function (c) { return caches.delete(c); }));
      })
      .then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // Amazon, AGS… : réseau direct

  // Pages : réseau d'abord (contenu toujours à jour), cache si hors ligne
  if (req.mode === "navigate") {
    e.respondWith(
      fetch(req)
        .then(function (rep) {
          var copie = rep.clone();
          caches.open(VERSION).then(function (cache) { cache.put(req, copie); });
          return rep;
        })
        .catch(function () {
          return caches.match(req).then(function (r) { return r || caches.match("/index.html"); });
        })
    );
    return;
  }

  // Ressources (CSS, JS, polices, images) : cache d'abord
  e.respondWith(
    caches.match(req).then(function (r) {
      return r || fetch(req).then(function (rep) {
        if (rep.ok) {
          var copie = rep.clone();
          caches.open(VERSION).then(function (cache) { cache.put(req, copie); });
        }
        return rep;
      });
    })
  );
});
