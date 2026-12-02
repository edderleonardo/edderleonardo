import { useState, useEffect } from "react";

const applyTheme = (dark) => {
  document.documentElement.classList.toggle("dark", dark);
  localStorage.setItem("theme", dark ? "dark" : "light");
};

export const DarkMode = () => {
  // The inline script in Layout.astro already set the class before paint,
  // so read the real state from the DOM after hydration.
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    setDarkMode(document.documentElement.classList.contains("dark"));
  }, []);

  const handleDarkMode = (event) => {
    const next = !darkMode;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!document.startViewTransition || reduceMotion) {
      applyTheme(next);
      setDarkMode(next);
      return;
    }

    // Circle reveal that grows from the button to the farthest corner
    const rect = event.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const root = document.documentElement;
    root.style.setProperty("--vt-x", `${x}px`);
    root.style.setProperty("--vt-y", `${y}px`);

    const transition = document.startViewTransition(() => {
      applyTheme(next);
    });
    setDarkMode(next);

    const feather = 120; // soft gradient edge width; keep in sync with global.css
    transition.ready.then(() => {
      root.animate(
        { "--vt-r": ["0px", `${radius + feather}px`] },
        {
          duration: 900,
          easing: "cubic-bezier(0.65, 0, 0.35, 1)",
          fill: "forwards",
          pseudoElement: "::view-transition-new(root)",
        }
      );
    });
  };

  const label = darkMode ? "Light mode" : "Dark mode";

  return (
    <button
      type="button"
      onClick={handleDarkMode}
      className="pref-button theme-toggle"
      data-dark={darkMode}
      title={label}
      aria-label={label}
    >
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
        <mask id="theme-toggle-moon-mask">
          <rect x="0" y="0" width="24" height="24" fill="white" />
          <circle className="theme-toggle__cutout" cx="17" cy="7" r="7" fill="black" />
        </mask>
        <circle
          className="theme-toggle__core"
          cx="12"
          cy="12"
          r="5"
          fill="currentColor"
          mask="url(#theme-toggle-moon-mask)"
        />
        <g className="theme-toggle__rays" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <line x1="12" y1="1.5" x2="12" y2="3.5" />
          <line x1="12" y1="20.5" x2="12" y2="22.5" />
          <line x1="1.5" y1="12" x2="3.5" y2="12" />
          <line x1="20.5" y1="12" x2="22.5" y2="12" />
          <line x1="4.6" y1="4.6" x2="6" y2="6" />
          <line x1="18" y1="18" x2="19.4" y2="19.4" />
          <line x1="4.6" y1="19.4" x2="6" y2="18" />
          <line x1="18" y1="6" x2="19.4" y2="4.6" />
        </g>
      </svg>
    </button>
  );
};
