
/* =========================================
   ANAS ALFEKY
   DIGITAL SIGNATURE
   HEADER COMPONENT — V1.2
========================================= */

import {
    getLanguage,
    toggleLanguage,
    onLanguageChange,
    t
} from "../core/language.js";

import {
    getTheme,
    toggleTheme,
    onThemeChange
} from "../core/theme.js";


/* -----------------------------------------
   1. CONFIGURATION
----------------------------------------- */

const HEADER_SELECTOR = "#site-header";

const NAV_ITEMS = [
    {
        key: "home",
        label: "Home",
        href: "/index.html",
        page: "home"
    },
    {
        key: "about",
        label: "About",
        href: "/pages/about.html",
        page: "about"
    },
    {
        key: "projects",
        label: "Projects",
        href: "/pages/projects.html",
        page: "projects"
    },
    {
        key: "contact",
        label: "Contact",
        href: "/pages/contact.html",
        page: "contact"
    }
];

let headerContainer = null;
let headerInitialized = false;

let languageUnsubscribe = null;
let themeUnsubscribe = null;

let documentClickHandler = null;
let documentKeydownHandler = null;


/* -----------------------------------------
   2. HELPERS
----------------------------------------- */

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return entities[character];
    });
}


function translate(key, fallback) {
    try {
        const result = t(key);

        if (
            typeof result === "string" &&
            result.trim() &&
            result !== key
        ) {
            return result;
        }
    } catch (error) {
        // Use the fallback when a translation is unavailable.
    }

    return fallback;
}


function getCurrentPage() {
    const pathname = window.location.pathname.toLowerCase();

    if (
        pathname === "/" ||
        pathname.endsWith("/index.html")
    ) {
        return "home";
    }

    if (pathname.includes("about")) {
        return "about";
    }

    if (pathname.includes("projects")) {
        return "projects";
    }

    if (pathname.includes("contact")) {
        return "contact";
    }

    return "";
}


function getDirection() {
    return getLanguage() === "ar" ? "rtl" : "ltr";
}


function getThemeIcon() {
    const theme = getTheme();

    if (theme === "dark") {
        return `
            <svg
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
            >
                <circle
                    cx="12"
                    cy="12"
                    r="4"
                    stroke="currentColor"
                    stroke-width="1.5"
                />
                <path
                    d="M12 2V4M12 20V22M4.93 4.93L6.34 6.34M17.66 17.66L19.07 19.07M2 12H4M20 12H22M4.93 19.07L6.34 17.66M17.66 6.34L19.07 4.93"
                    stroke="currentColor"
                    stroke-width="1.5"
                    stroke-linecap="round"
                />
            </svg>
        `;
    }

    return `
        <svg
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
        >
            <path
                d="M20.2 15.1A8.5 8.5 0 0 1 8.9 3.8 8.5 8.5 0 1 0 20.2 15.1Z"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
            />
        </svg>
    `;
}


function getMenuIcon(isOpen = false) {
    if (isOpen) {
        return `
            <svg
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
            >
                <path
                    d="M6 6L18 18M18 6L6 18"
                    stroke="currentColor"
                    stroke-width="1.6"
                    stroke-linecap="round"
                />
            </svg>
        `;
    }

    return `
        <svg
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
        >
            <path
                d="M3 8H21M3 16H21"
                stroke="currentColor"
                stroke-width="1.6"
                stroke-linecap="round"
            />
        </svg>
    `;
}


/* -----------------------------------------
   3. NAVIGATION MARKUP
----------------------------------------- */

function getNavigationMarkup(isMobile = false) {
    const currentPage = getCurrentPage();

    return NAV_ITEMS.map(item => {
        const active = currentPage === item.page;

        const label = translate(
            `nav.${item.key}`,
            item.label
        );

        return `
            <a
                class="nav-link${active ? " is-active" : ""}"
                href="${item.href}"
                ${active ? 'aria-current="page"' : ""}
                ${isMobile ? 'data-mobile-link' : ""}
            >
                <span>${escapeHTML(label)}</span>
            </a>
        `;
    }).join("");
}


/* -----------------------------------------
   4. HEADER MARKUP
----------------------------------------- */

function getHeaderMarkup() {
    const language = getLanguage();
    const direction = getDirection();

    const isArabic = language === "ar";

    const brandLabel = "Anas Alfeky";

    const languageLabel = isArabic
        ? "Switch to English"
        : "التبديل إلى العربية";

    const themeLabel = getTheme() === "dark"
        ? translate("theme.light", "Switch to light mode")
        : translate("theme.dark", "Switch to dark mode");

    const contactLabel = translate(
        "nav.contact",
        "Let's Talk"
    );

    const languageText = isArabic ? "EN" : "AR";

    return `
        <div
            class="nav-container"
            dir="${direction}"
        >

            <!-- BRAND -->

            <a
                class="header-brand nav-brand"
                href="/index.html"
                aria-label="${brandLabel} - Home"
            >
                <span class="brand-name">
                    ANAS<span class="brand-accent">.</span>
                    ALFEKY
                </span>
            </a>


            <!-- DESKTOP NAVIGATION -->

            <nav
                class="nav-links"
                aria-label="${escapeHTML(
                    translate("nav.main", "Main navigation")
                )}"
            >
                ${getNavigationMarkup()}
            </nav>


            <!-- HEADER ACTIONS -->

            <div class="header-actions nav-actions">

                <button
                    class="header-control control-button"
                    type="button"
                    data-language-toggle
                    aria-label="${escapeHTML(languageLabel)}"
                    title="${escapeHTML(languageLabel)}"
                >
                    <span>${languageText}</span>
                </button>

                <button
                    class="header-control control-button theme-toggle"
                    type="button"
                    data-theme-toggle
                    aria-label="${escapeHTML(themeLabel)}"
                    title="${escapeHTML(themeLabel)}"
                >
                    ${getThemeIcon()}
                </button>

                <a
                    class="header-contact-link"
                    href="/pages/contact.html"
                >
                    <span>${escapeHTML(contactLabel)}</span>
                    <span class="contact-arrow" aria-hidden="true">↗</span>
                </a>

                <button
                    class="nav-menu-toggle"
                    type="button"
                    data-menu-toggle
                    aria-label="${escapeHTML(
                        translate("nav.openMenu", "Open navigation menu")
                    )}"
                    aria-expanded="false"
                    aria-controls="mobile-navigation"
                >
                    <span data-menu-icon>
                        ${getMenuIcon()}
                    </span>
                </button>

            </div>

        </div>


        <!-- MOBILE NAVIGATION -->

        <nav
            class="mobile-navigation"
            id="mobile-navigation"
            aria-label="${escapeHTML(
                translate("nav.mobile", "Mobile navigation")
            )}"
            aria-hidden="true"
        >

            <div class="mobile-navigation__inner">

                <div class="mobile-navigation__links">
                    ${getNavigationMarkup(true)}
                </div>

                <div class="mobile-navigation__footer">

                    <button
                        class="header-control control-button"
                        type="button"
                        data-language-toggle
                    >
                        <span>${languageText}</span>
                    </button>

                    <button
                        class="header-control control-button theme-toggle"
                        type="button"
                        data-theme-toggle
                    >
                        ${getThemeIcon()}
                    </button>

                    <a
                        class="header-contact-link"
                        href="/pages/contact.html"
                    >
                        <span>${escapeHTML(contactLabel)}</span>
                        <span aria-hidden="true">↗</span>
                    </a>

                </div>

            </div>

        </nav>
    `;
}


/* -----------------------------------------
   5. MOBILE MENU
----------------------------------------- */

function setMobileMenuState(isOpen) {
    if (!headerContainer) return;

    const menu = headerContainer.querySelector(
        "#mobile-navigation"
    );

    const toggle = headerContainer.querySelector(
        "[data-menu-toggle]"
    );

    const icon = headerContainer.querySelector(
        "[data-menu-icon]"
    );

    if (!menu || !toggle) return;

    menu.classList.toggle("is-open", isOpen);

    toggle.classList.toggle("is-active", isOpen);

    toggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

    menu.setAttribute(
        "aria-hidden",
        String(!isOpen)
    );

    toggle.setAttribute(
        "aria-label",
        isOpen
            ? translate("nav.closeMenu", "Close navigation menu")
            : translate("nav.openMenu", "Open navigation menu")
    );

    if (icon) {
        icon.innerHTML = getMenuIcon(isOpen);
    }

    document.body.classList.toggle(
        "menu-is-open",
        isOpen
    );
}


/* -----------------------------------------
   6. EVENT HANDLING
----------------------------------------- */

function handleHeaderClick(event) {
    const languageButton = event.target.closest(
        "[data-language-toggle]"
    );

    if (languageButton) {
        event.preventDefault();
        toggleLanguage();
        return;
    }

    const themeButton = event.target.closest(
        "[data-theme-toggle]"
    );

    if (themeButton) {
        event.preventDefault();
        toggleTheme();
        return;
    }

    const menuButton = event.target.closest(
        "[data-menu-toggle]"
    );

    if (menuButton) {
        event.preventDefault();

        const isOpen =
            menuButton.getAttribute("aria-expanded") === "true";

        setMobileMenuState(!isOpen);
        return;
    }

    const mobileLink = event.target.closest(
        "[data-mobile-link]"
    );

    if (mobileLink) {
        setMobileMenuState(false);
    }
}


function handleDocumentClick(event) {
    if (!headerContainer) return;

    const menu = headerContainer.querySelector(
        "#mobile-navigation"
    );

    if (!menu || !menu.classList.contains("is-open")) {
        return;
    }

    if (!headerContainer.contains(event.target)) {
        setMobileMenuState(false);
    }
}


function handleDocumentKeydown(event) {
    if (event.key !== "Escape") return;

    setMobileMenuState(false);
}


/* -----------------------------------------
   7. SCROLL STATE
----------------------------------------- */

function updateHeaderScrollState() {
    if (!headerContainer) return;

    const isScrolled = window.scrollY > 32;

    headerContainer.classList.toggle(
        "is-scrolled",
        isScrolled
    );
}


/* -----------------------------------------
   8. RENDER HEADER
----------------------------------------- */

export function renderHeader() {
    const container = document.querySelector(
        HEADER_SELECTOR
    );

    if (!container) return;

    headerContainer = container;

    /*
     * Important:
     * The HTML page already contains the semantic
     * <header id="site-header"> element.
     *
     * Therefore, this component must render only
     * the inner content, never another <header>.
     */

    container.innerHTML = getHeaderMarkup();

    updateHeaderScrollState();
}


/* -----------------------------------------
   9. INITIALIZE HEADER
----------------------------------------- */

export function initializeHeader() {
    if (headerInitialized) {
        renderHeader();
        return;
    }

    headerContainer = document.querySelector(
        HEADER_SELECTOR
    );

    if (!headerContainer) return;

    renderHeader();

    headerContainer.addEventListener(
        "click",
        handleHeaderClick
    );

    documentClickHandler = handleDocumentClick;
    documentKeydownHandler = handleDocumentKeydown;

    document.addEventListener(
        "click",
        documentClickHandler
    );

    document.addEventListener(
        "keydown",
        documentKeydownHandler
    );

    window.addEventListener(
        "scroll",
        updateHeaderScrollState,
        { passive: true }
    );

    languageUnsubscribe = onLanguageChange(() => {
        renderHeader();
    });

    themeUnsubscribe = onThemeChange(() => {
        renderHeader();
    });

    headerInitialized = true;
}


/* -----------------------------------------
   10. DESTROY HEADER
----------------------------------------- */

export function destroyHeader() {
    if (!headerInitialized) return;

    if (headerContainer) {
        headerContainer.removeEventListener(
            "click",
            handleHeaderClick
        );

        headerContainer.innerHTML = "";
    }

    if (documentClickHandler) {
        document.removeEventListener(
            "click",
            documentClickHandler
        );
    }

    if (documentKeydownHandler) {
        document.removeEventListener(
            "keydown",
            documentKeydownHandler
        );
    }

    window.removeEventListener(
        "scroll",
        updateHeaderScrollState
    );

    if (typeof languageUnsubscribe === "function") {
        languageUnsubscribe();
    }

    if (typeof themeUnsubscribe === "function") {
        themeUnsubscribe();
    }

    document.body.classList.remove("menu-is-open");

    headerContainer = null;

    languageUnsubscribe = null;
    themeUnsubscribe = null;

    documentClickHandler = null;
    documentKeydownHandler = null;

    headerInitialized = false;
}