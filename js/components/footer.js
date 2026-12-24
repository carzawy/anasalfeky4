
/* =========================================
   ANAS ALFEKY
   DIGITAL SIGNATURE
   FOOTER COMPONENT — V1.2
========================================= */

import {
    getLanguage,
    t,
    onLanguageChange
} from "../core/language.js";


/* -----------------------------------------
   1. CONFIGURATION
----------------------------------------- */

const FOOTER_SELECTOR = "#site-footer";

const SOCIAL_LINKS = [
    {
        name: "LinkedIn",
        url: "",
        icon: "linkedin"
    },
    {
        name: "GitHub",
        url: "",
        icon: "github"
    },
    {
        name: "Behance",
        url: "",
        icon: "behance"
    },
    {
        name: "Instagram",
        url: "",
        icon: "instagram"
    }
];

const FOOTER_LINKS = [
    {
        key: "home",
        label: "Home",
        href: "/index.html"
    },
    {
        key: "about",
        label: "About",
        href: "/pages/about.html"
    },
    {
        key: "projects",
        label: "Projects",
        href: "/pages/projects.html"
    },
    {
        key: "contact",
        label: "Contact",
        href: "/pages/contact.html"
    }
];

let footerContainer = null;
let footerInitialized = false;
let languageUnsubscribe = null;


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
        // Use fallback text if translation is unavailable.
    }

    return fallback;
}


function getDirection() {
    return getLanguage() === "ar" ? "rtl" : "ltr";
}


function getCurrentYear() {
    return new Date().getFullYear();
}


/* -----------------------------------------
   3. SOCIAL ICONS
----------------------------------------- */

const FOOTER_ICONS = {
    linkedin: `
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
                d="M7 9V17M7 7V7.01M11 17V9H15V17M11 13C11 10.8 12.2 9 14.2 9C16.2 9 17 10.4 17 12.5V17"
                stroke="currentColor"
                stroke-width="1.6"
                stroke-linecap="round"
                stroke-linejoin="round"
            />
            <rect
                x="3"
                y="3"
                width="18"
                height="18"
                rx="3"
                stroke="currentColor"
                stroke-width="1.3"
            />
        </svg>
    `,

    github: `
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
                d="M9 19C4.5 20.5 4.5 16.5 2.5 16M15.5 21V17.5C15.5 16.5 15.6 16.1 15 15.5C18.3 15.1 21.5 13.9 21.5 8.5C21.5 7 21 5.8 20 4.8C20.3 4 20.3 2.7 19.8 2C19.8 2 18.5 1.8 15.5 3.8C13.2 3.2 10.8 3.2 8.5 3.8C5.5 1.8 4.2 2 4.2 2C3.7 2.7 3.7 4 4 4.8C3 5.8 2.5 7 2.5 8.5C2.5 13.9 5.7 15.1 9 15.5C8.4 16.1 8.5 17 8.5 18V21"
                stroke="currentColor"
                stroke-width="1.4"
                stroke-linecap="round"
                stroke-linejoin="round"
            />
        </svg>
    `,

    behance: `
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
                d="M3 6H10C12 6 13 7.1 13 8.8C13 10.4 12 11.2 10.5 11.5C12.4 11.7 13.5 12.7 13.5 14.5C13.5 16.5 12 18 9.5 18H3V6Z"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linejoin="round"
            />
            <path
                d="M3 11.5H9.5M16 7H21M15 13H22C22 10.8 20.8 9.5 18.5 9.5C16.2 9.5 14.5 11.2 14.5 13.7C14.5 16.2 16 18 18.5 18C20.2 18 21.4 17.2 22 15.8"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
            />
        </svg>
    `,

    instagram: `
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <rect
                x="3"
                y="3"
                width="18"
                height="18"
                rx="5"
                stroke="currentColor"
                stroke-width="1.5"
            />
            <circle
                cx="12"
                cy="12"
                r="4"
                stroke="currentColor"
                stroke-width="1.5"
            />
            <circle
                cx="17.5"
                cy="6.8"
                r="1"
                fill="currentColor"
            />
        </svg>
    `
};


/* -----------------------------------------
   4. NAVIGATION MARKUP
----------------------------------------- */

function getFooterNavigationMarkup() {
    return FOOTER_LINKS.map(link => {
        const label = translate(
            `nav.${link.key}`,
            link.label
        );

        return `
            <a
                class="footer__link"
                href="${link.href}"
            >
                ${escapeHTML(label)}
            </a>
        `;
    }).join("");
}


/* -----------------------------------------
   5. SOCIAL MARKUP
----------------------------------------- */

function getSocialMarkup() {
    return SOCIAL_LINKS
        .filter(social => social.url && social.url.trim())
        .map(social => {
            const icon = FOOTER_ICONS[social.icon] || "";

            return `
                <a
                    class="footer__social-link"
                    href="${escapeHTML(social.url)}"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="${escapeHTML(social.name)}"
                    title="${escapeHTML(social.name)}"
                >
                    ${icon}
                </a>
            `;
        })
        .join("");
}


/* -----------------------------------------
   6. FOOTER MARKUP
----------------------------------------- */

function getFooterMarkup() {
    const direction = getDirection();

    const description = translate(
        "footer.description",
        "A personal space exploring ideas, building digital experiences, and turning vision into meaningful work."
    );

    const availability = translate(
        "footer.availability",
        "Available for selected opportunities"
    );

    const navigationTitle = translate(
        "footer.navigation",
        "Explore"
    );

    const socialTitle = translate(
        "footer.connect",
        "Connect"
    );

    const copyright = translate(
        "footer.copyright",
        "All rights reserved."
    );

    const signature = translate(
        "footer.signature",
        "Designed & developed with intention."
    );

    const backToTop = translate(
        "footer.backToTop",
        "Back to top"
    );

    return `
        <div
            class="footer__main"
            dir="${direction}"
        >

            <!-- BRAND COLUMN -->

            <div class="footer__brand">

                <a
                    class="footer__brand-link"
                    href="/index.html"
                    aria-label="Anas Alfeky - Home"
                >
                    <span class="footer__brand-name">
                        ANAS<span class="brand-accent">.</span>
                        ALFEKY
                    </span>
                </a>

                <p class="footer__description">
                    ${escapeHTML(description)}
                </p>

                <div class="footer__availability">
                    <span
                        class="footer__availability-dot"
                        aria-hidden="true"
                    ></span>

                    <span>
                        ${escapeHTML(availability)}
                    </span>
                </div>

            </div>


            <!-- NAVIGATION COLUMN -->

            <div class="footer__column">

                <h3 class="footer__column-title">
                    ${escapeHTML(navigationTitle)}
                </h3>

                <nav
                    class="footer__navigation"
                    aria-label="${escapeHTML(navigationTitle)}"
                >
                    ${getFooterNavigationMarkup()}
                </nav>

            </div>


            <!-- SOCIAL COLUMN -->

            <div class="footer__column footer__social-column">

                <h3 class="footer__column-title">
                    ${escapeHTML(socialTitle)}
                </h3>

                <div class="footer__socials">
                    ${getSocialMarkup()}
                </div>

            </div>

        </div>


        <!-- FOOTER BOTTOM -->

        <div class="footer__bottom" dir="${direction}">

            <p class="footer__copyright">
                © ${getCurrentYear()} Anas Alfeky.
                ${escapeHTML(copyright)}
            </p>

            <p class="footer__signature">
                ${escapeHTML(signature)}
            </p>

            <button
                class="footer__back-to-top"
                type="button"
                data-back-to-top
                aria-label="${escapeHTML(backToTop)}"
                title="${escapeHTML(backToTop)}"
            >
                <span>${escapeHTML(backToTop)}</span>

                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                >
                    <path
                        d="M12 19V5M5 12L12 5L19 12"
                        stroke="currentColor"
                        stroke-width="1.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                    />
                </svg>
            </button>

        </div>
    `;
}


/* -----------------------------------------
   7. EVENTS
----------------------------------------- */

function handleFooterClick(event) {
    const backToTopButton = event.target.closest(
        "[data-back-to-top]"
    );

    if (!backToTopButton) return;

    event.preventDefault();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


/* -----------------------------------------
   8. RENDER FOOTER
----------------------------------------- */

export function renderFooter() {
    const container = document.querySelector(
        FOOTER_SELECTOR
    );

    if (!container) return;

    footerContainer = container;

    /*
     * The page already owns the semantic
     * <footer id="site-footer"> element.
     *
     * Render only its inner content.
     * Never create another footer wrapper.
     */

    container.innerHTML = getFooterMarkup();
}


/* -----------------------------------------
   9. INITIALIZE FOOTER
----------------------------------------- */

export function initializeFooter() {
    if (footerInitialized) {
        renderFooter();
        return;
    }

    footerContainer = document.querySelector(
        FOOTER_SELECTOR
    );

    if (!footerContainer) return;

    renderFooter();

    footerContainer.addEventListener(
        "click",
        handleFooterClick
    );

    languageUnsubscribe = onLanguageChange(() => {
        renderFooter();
    });

    footerInitialized = true;
}


/* -----------------------------------------
   10. DESTROY FOOTER
----------------------------------------- */

export function destroyFooter() {
    if (!footerInitialized) return;

    if (footerContainer) {
        footerContainer.removeEventListener(
            "click",
            handleFooterClick
        );

        footerContainer.innerHTML = "";
    }

    if (typeof languageUnsubscribe === "function") {
        languageUnsubscribe();
    }

    footerContainer = null;
    languageUnsubscribe = null;
    footerInitialized = false;
}