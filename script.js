(() => {
  const storageKey = "portfolio-language";
  const supported = ["es", "en"];
  const translations = {
    es: { home:"Inicio", projects:"Proyectos", about:"Sobre mí", contact:"Contacto", switch:"EN", switchLabel:"Switch to English", footer:"Portfolio personal", contactCta:"Hablemos" },
    en: { home:"Home", projects:"Projects", about:"About me", contact:"Contact", switch:"ES", switchLabel:"Cambiar a español", footer:"Personal portfolio", contactCta:"Let's talk" }
  };
  const getLanguage = () => {
    const saved = localStorage.getItem(storageKey);
    return supported.includes(saved) ? saved : "es";
  };
  const applyLanguage = (language) => {
    const lang = supported.includes(language) ? language : "es";
    document.documentElement.lang = lang;
    document.documentElement.dataset.language = lang;
    document.querySelectorAll("[data-es][data-en]").forEach((element) => {
      element.textContent = element.dataset[lang];
    });
    document.querySelectorAll(".lang-es, .lang-en").forEach((element) => {
      element.hidden = !element.classList.contains("lang-" + lang);
    });
    document.querySelectorAll("[data-language-toggle]").forEach((button) => {
      button.textContent = translations[lang].switch;
      button.setAttribute("aria-label", translations[lang].switchLabel);
      button.setAttribute("title", translations[lang].switchLabel);
    });
    localStorage.setItem(storageKey, lang);
  };
  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("[data-language-toggle]").forEach((button) => {
      button.addEventListener("click", () => applyLanguage(document.documentElement.lang === "es" ? "en" : "es"));
    });
    applyLanguage(getLanguage());
    const year = document.querySelector("[data-current-year]");
    if (year) year.textContent = new Date().getFullYear();
  });
})();