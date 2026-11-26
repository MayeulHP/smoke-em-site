/* Fills the placeholders from config.js, the trailer (click to load), the
   screenshot viewer and the year. No cookies, no trackers, no network calls
   except YouTube once someone presses play on the trailer. */
(function () {
  "use strict";
  var C = window.SMOKEEM_CONFIG || {};
  var has = function (k) { return typeof C[k] === "string" && C[k].trim() !== ""; };

  // <x data-text="key">TODO text</x>  → text replaced, or marked as TODO
  document.querySelectorAll("[data-text]").forEach(function (el) {
    var k = el.getAttribute("data-text");
    if (has(k)) el.textContent = C[k];
    else el.classList.add("todo");
  });

  // <a data-link="key"> → href set, or marked as TODO (kept focusable, goes nowhere)
  document.querySelectorAll("a[data-link]").forEach(function (a) {
    var k = a.getAttribute("data-link");
    if (has(k)) {
      a.href = C[k];
      if (/^https?:/.test(C[k])) { a.target = "_blank"; a.rel = "noopener"; }
    } else {
      a.classList.add("todo-link");
      a.setAttribute("aria-disabled", "true");
      a.title = "Link not set yet (" + k + " in config.js)";
      a.addEventListener("click", function (e) { e.preventDefault(); });
    }
  });

  // <a data-email> → mailto
  document.querySelectorAll("a[data-email]").forEach(function (a) {
    if (has("contactEmail")) { a.href = "mailto:" + C.contactEmail; a.textContent = C.contactEmail; }
    else { a.classList.add("todo"); a.removeAttribute("href"); }
  });

  // Year in the footer
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  // Trailer: privacy-friendly, the iframe exists only after a click.
  var t = document.querySelector("[data-trailer]");
  if (t) {
    var btn = t.querySelector("button");
    if (has("trailerYoutubeId")) {
      t.classList.add("ready");
      btn.disabled = false;
      btn.addEventListener("click", function () {
        var f = document.createElement("iframe");
        f.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(C.trailerYoutubeId) + "?autoplay=1&rel=0";
        f.title = "Smoke'Em trailer";
        f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
        f.allowFullscreen = true;
        t.innerHTML = "";
        t.appendChild(f);
      });
    } else {
      btn.disabled = true;
    }
  }

  // Screenshot viewer
  var dlg = document.getElementById("viewer");
  if (dlg && typeof dlg.showModal === "function") {
    var img = dlg.querySelector("img"), cap = dlg.querySelector("p");
    document.querySelectorAll("a.shot-link").forEach(function (a) {
      a.addEventListener("click", function (e) {
        e.preventDefault();
        var i = a.querySelector("img");
        img.src = a.href; img.alt = i ? i.alt : "";
        cap.textContent = a.getAttribute("data-caption") || "";
        dlg.showModal();
      });
    });
    dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
    dlg.querySelector("button").addEventListener("click", function () { dlg.close(); });
  }
})();
