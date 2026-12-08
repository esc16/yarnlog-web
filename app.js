(function () {
  const SUPPORTED = ["en", "es", "ko"];
  const STORAGE_KEY = "yarnlog_web_lang";

  function applyLang(lang) {
    const chosen = SUPPORTED.includes(lang) ? lang : "en";
    document.body.className = "lang-" + chosen;
    document.documentElement.lang = chosen;

    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-set-lang") === chosen);
    });

    try {
      localStorage.setItem(STORAGE_KEY, chosen);
    } catch (_) {}
  }

  document.addEventListener("DOMContentLoaded", function () {
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get("lang");
    let savedLang = null;
    try {
      savedLang = localStorage.getItem(STORAGE_KEY);
    } catch (_) {}

    const initial = SUPPORTED.includes(urlLang)
      ? urlLang
      : SUPPORTED.includes(savedLang)
      ? savedLang
      : "en";

    applyLang(initial);

    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyLang(btn.getAttribute("data-set-lang"));
      });
    });
  });
})();
