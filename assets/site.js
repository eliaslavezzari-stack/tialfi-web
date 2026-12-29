(function () {
  var root = document.documentElement;

  function setLang(lang, remember) {
    if (lang !== "de" && lang !== "en") lang = "en";
    root.setAttribute("data-lang", lang);
    root.lang = lang;
    var title = root.getAttribute("data-title-" + lang);
    if (title) document.title = title;
    // Only stored when the visitor picks a language, never automatically.
    if (remember) { try { localStorage.setItem("tialfi-lang", lang); } catch (e) {} }
    var labelled = document.querySelectorAll("[data-label-en]");
    for (var a = 0; a < labelled.length; a++) labelled[a].setAttribute("aria-label", labelled[a].getAttribute("data-label-" + lang));
    var buttons = document.querySelectorAll(".lang button");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute("aria-pressed", buttons[i].getAttribute("data-set-lang") === lang ? "true" : "false");
    }
    var counters = document.querySelectorAll("[data-count]");
    for (var c = 0; c < counters.length; c++) {
      counters[c].textContent = Number(counters[c].getAttribute("data-count")).toLocaleString(lang === "de" ? "de-DE" : "en-US");
    }
  }

  document.addEventListener("click", function (e) {
    var btn = e.target.closest ? e.target.closest("[data-set-lang]") : null;
    if (btn) setLang(btn.getAttribute("data-set-lang"), true);
  });

  document.addEventListener("DOMContentLoaded", function () {
    setLang(root.getAttribute("data-lang") || "en");

    // Footer year
    var years = document.querySelectorAll("[data-year]");
    for (var y = 0; y < years.length; y++) years[y].textContent = new Date().getFullYear();

    // The race on the home page: bars and step counts run once on load.
    var race = document.querySelector(".race");
    if (!race) return;
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var counters = race.querySelectorAll("[data-count]");
    if (reduce) return;
    race.classList.add("animate");
    var start = null;
    var duration = 2400;
    function format(n) { return Math.round(n).toLocaleString(root.lang === "de" ? "de-DE" : "en-US"); }
    function tick(t) {
      if (start === null) start = t;
      var p = Math.min(1, (t - start) / duration);
      var eased = 1 - Math.pow(1 - p, 3);
      for (var c = 0; c < counters.length; c++) {
        counters[c].textContent = format(eased * Number(counters[c].getAttribute("data-count")));
      }
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  });
})();
