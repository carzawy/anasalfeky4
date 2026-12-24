
/* =========================================
   ANAS ALFEKY — THEME SYSTEM
   Dark / Light Mode
========================================= */

const THEME_STORAGE_KEY = "anas_alfeky_theme";

export const DEFAULT_THEME = "dark";

export const SUPPORTED_THEMES = ["dark", "light"];

const THEME_COLORS = {
    dark: "#0B0E0F",
    light: "#F4F1EA"
};

/* =========================================
   STORAGE
========================================= */

function readStoredTheme() {
    try {
        const storedTheme = localStorage.getItem(THEME_STORAGE_KEY);

        if (SUPPORTED_THEMES.includes(storedTheme)) {
            return storedTheme;
        }
    } catch (error) {
        console.warn("[Theme] Unable to read saved theme:", error);
    }

    return null;
}

function saveTheme(theme) {
    try {
        localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch (error) {
        console.warn("[Theme] Unable to save theme:", error);
    }
}

/* =========================================
   THEME APPLICATION
========================================= */

function updateThemeColor(theme) {
    const color = THEME_COLORS[theme];

    let meta = document.querySelector(
        'meta[name="theme-color"]'
    );

    if (!meta) {
        meta = document.createElement("meta");
        meta.setAttribute("name", "theme-color");
        document.head.appendChild(meta);
    }

    meta.setAttribute("content", color);
}

export function getTheme() {
    const activeTheme =
        document.documentElement.getAttribute("data-theme");

    return SUPPORTED_THEMES.includes(activeTheme)
        ? activeTheme
        : DEFAULT_THEME;
}

export function setTheme(theme, options = {}) {
    if (!SUPPORTED_THEMES.includes(theme)) {
        console.warn(`[Theme] Unsupported theme: ${theme}`);
        return getTheme();
    }

    const {
        persist = true,
        dispatchEvent = true
    } = options;

    const previousTheme = getTheme();

    document.documentElement.setAttribute(
        "data-theme",
        theme
    );

    document.documentElement.style.colorScheme = theme;

    updateThemeColor(theme);

    if (persist) {
        saveTheme(theme);
    }

    if (dispatchEvent && previousTheme !== theme) {
        window.dispatchEvent(
            new CustomEvent("theme:changed", {
                detail: {
                    theme,
                    previousTheme
                }
            })
        );
    }

    return theme;
}

/* =========================================
   THEME CONTROLS
========================================= */

export function toggleTheme() {
    const nextTheme = getTheme() === "dark"
        ? "light"
        : "dark";

    return setTheme(nextTheme);
}

export function initializeTheme() {
    const savedTheme = readStoredTheme();

    const initialTheme = savedTheme || DEFAULT_THEME;

    setTheme(initialTheme, {
        persist: false,
        dispatchEvent: false
    });

    return initialTheme;
}

/* =========================================
   THEME EVENTS
========================================= */

export function onThemeChange(callback) {
    if (typeof callback !== "function") {
        return () => {};
    }

    const handler = (event) => {
        callback(event.detail.theme, event.detail);
    };

    window.addEventListener("theme:changed", handler);

    return () => {
        window.removeEventListener("theme:changed", handler);
    };
}

/* =========================================
   THEME UTILITIES
========================================= */

export function getSupportedThemes() {
    return [...SUPPORTED_THEMES];
}

export function isDarkMode() {
    return getTheme() === "dark";
}

export function isLightMode() {
    return getTheme() === "light";
}