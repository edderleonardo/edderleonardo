import { useState, useEffect } from "react";

export const LanguagePicker = () => {
  const [language, setLanguage] = useState("en");

  useEffect(() => {
    // Detect language from URL path
    setLanguage(window.location.pathname.startsWith("/es") ? "es" : "en");
  }, []);

  const handleLanguageChange = () => {
    window.location.href = window.location.pathname.startsWith("/es") ? "/" : "/es/";
  };

  // Show the language you will switch to
  const target = language === "en" ? "ES" : "EN";
  const label = language === "en" ? "Cambiar a español" : "Switch to English";

  return (
    <button
      type="button"
      onClick={handleLanguageChange}
      className="pref-button lang-toggle"
      title={label}
      aria-label={label}
    >
      <svg
        viewBox="0 0 24 24"
        width="18"
        height="18"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18" />
        <path d="M12 3a14 14 0 0 1 0 18a14 14 0 0 1 0-18" />
      </svg>
      <span>{target}</span>
    </button>
  );
};
