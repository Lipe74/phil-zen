/* Phil-Zen — navigation et petites améliorations */
(function () {
  "use strict";

  var navToggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("nav-principale");
  var sousToggles = document.querySelectorAll(".nav__sous-toggle");

  function ouvrirSous(bouton, ouvert) {
    var menu = document.getElementById(bouton.getAttribute("aria-controls"));
    if (!menu) return;
    bouton.setAttribute("aria-expanded", String(ouvert));
    menu.classList.toggle("est-ouvert", ouvert);
  }

  function fermerTousSous(sauf) {
    sousToggles.forEach(function (b) {
      if (b !== sauf) ouvrirSous(b, false);
    });
  }

  function ouvrirNav(ouvert) {
    if (!navToggle || !nav) return;
    navToggle.setAttribute("aria-expanded", String(ouvert));
    navToggle.setAttribute("aria-label", ouvert ? "Fermer le menu" : "Ouvrir le menu");
    nav.classList.toggle("est-ouvert", ouvert);
    if (!ouvert) fermerTousSous();
  }

  if (navToggle) {
    navToggle.addEventListener("click", function () {
      ouvrirNav(navToggle.getAttribute("aria-expanded") !== "true");
    });
  }

  sousToggles.forEach(function (bouton) {
    bouton.addEventListener("click", function (e) {
      e.stopPropagation();
      var ouvert = bouton.getAttribute("aria-expanded") !== "true";
      fermerTousSous(bouton);
      ouvrirSous(bouton, ouvert);
    });
  });

  // Fermeture au clic extérieur
  document.addEventListener("click", function (e) {
    if (!e.target.closest(".nav__item--sous")) fermerTousSous();
    if (nav && navToggle && !e.target.closest(".entete")) ouvrirNav(false);
  });

  // Fermeture avec Échap (et retour du focus)
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    var ouvert = document.querySelector('.nav__sous-toggle[aria-expanded="true"]');
    if (ouvert) {
      fermerTousSous();
      ouvert.focus();
    } else if (navToggle && navToggle.getAttribute("aria-expanded") === "true") {
      ouvrirNav(false);
      navToggle.focus();
    }
  });

  // Sous-menu : fermeture quand le focus clavier le quitte (bureau)
  document.querySelectorAll(".nav__item--sous").forEach(function (item) {
    item.addEventListener("focusout", function (e) {
      if (!item.contains(e.relatedTarget)) {
        var b = item.querySelector(".nav__sous-toggle");
        if (b) ouvrirSous(b, false);
      }
    });
  });

  // Année du copyright
  var annee = document.getElementById("annee");
  if (annee) annee.textContent = new Date().getFullYear();
})();

/* Service worker : rend le site installable (Android) et consultable hors ligne */
if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
  window.addEventListener("load", function () {
    navigator.serviceWorker.register("/sw.js").catch(function () { /* sans incidence pour la navigation */ });
  });
}
