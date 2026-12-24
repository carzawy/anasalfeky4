
/* =========================================================
   ANAS ALFEKY — 404 PAGE
   Language / Theme / Components / Animations
========================================================= */

import {
    initializeLanguage,
    getLanguage,
    onLanguageChange,
    applyTranslations
} from "../core/language.js";

import {
    initializeTheme
} from "../core/theme.js";

import {
    initializeHeader,
    destroyHeader
} from "../components/header.js";

import {
    initializeFooter,
    destroyFooter
} from "../components/footer.js";

import {
    initializeScroll,
    destroyScroll
} from "../components/scroll.js";

import {
    initializeCursor,
    destroyCursor
} from "../components/cursor.js";

import {
    initializePageTransitions,
    destroyPageTransitions
} from "../components/page-transition.js";

import {
    initializeAnimations,
    refreshAnimations,
    destroyAnimations
} from "../components/animations.js";


/* =========================================================
   TRANSLATIONS
========================================================= */

const TRANSLATIONS = {

    en: {

        "error.eyebrow":
            "SOMETHING WENT OFF TRACK",

        "error.title":
            "THIS PAGE DOESN'T EXIST.",

        "error.description":
            "The page you're looking for may have been moved, removed, or never existed in the first place.",

        "error.homeButton":
            "BACK TO HOMEPAGE",

        "error.projectsButton":
            "EXPLORE PROJECTS",

        "error.bottomLeft":
            "ERROR CODE — 404",

        "error.bottomRight":
            "LOST IN THE DIGITAL SPACE"

    },


    ar: {

        "error.eyebrow":
            "يبدو أننا خرجنا عن المسار",

        "error.title":
            "هذه الصفحة غير موجودة.",

        "error.description":
            "الصفحة التي تبحث عنها ربما تم نقلها أو حذفها، أو أنها غير موجودة من الأساس.",

        "error.homeButton":
            "العودة إلى الرئيسية",

        "error.projectsButton":
            "استكشف المشاريع",

        "error.bottomLeft":
            "رمز الخطأ — 404",

        "error.bottomRight":
            "ضائع في الفضاء الرقمي"

    }

};


/* =========================================================
   STATE
========================================================= */

let languageUnsubscribe = null;
let isInitialized = false;


/* =========================================================
   TRANSLATION HELPERS
========================================================= */

function getTranslations() {

    const language = getLanguage();

    return TRANSLATIONS[language] || TRANSLATIONS.en;

}


function updateTextContent() {

    const translations = getTranslations();

    document
        .querySelectorAll("[data-i18n]")
        .forEach(element => {

            const key = element.dataset.i18n;

            if (!key || !translations[key]) return;

            element.textContent = translations[key];

        });

    updateDocumentLanguage();

}


function updateDocumentLanguage() {

    const language = getLanguage();

    document.documentElement.lang = language;

    document.documentElement.dir =
        language === "ar" ? "rtl" : "ltr";

}


/* =========================================================
   BACK TO TOP
========================================================= */

function initializeBackToTop() {

    const button = document.querySelector("#back-to-top");

    if (!button) return;

    button.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches ? "auto" : "smooth"

        });

    });

}


/* =========================================================
   LANGUAGE CHANGE
========================================================= */

function handleLanguageChange() {

    updateTextContent();

    applyTranslations();

    refreshAnimations();

}


/* =========================================================
   INITIALIZATION
========================================================= */

export function initialize404Page() {

    if (isInitialized) return;

    isInitialized = true;

    initializeLanguage();

    initializeTheme();

    initializeHeader();

    initializeFooter();

    initializeScroll();

    initializeCursor();

    initializePageTransitions();

    initializeAnimations();

    updateTextContent();

    initializeBackToTop();

    languageUnsubscribe = onLanguageChange(
        handleLanguageChange
    );

    refreshAnimations();

}


/* =========================================================
   CLEANUP
========================================================= */

export function destroy404Page() {

    if (!isInitialized) return;

    languageUnsubscribe?.();

    languageUnsubscribe = null;

    destroyHeader();

    destroyFooter();

    destroyScroll();

    destroyCursor();

    destroyPageTransitions();

    destroyAnimations();

    isInitialized = false;

}


/* =========================================================
   AUTO START
========================================================= */

initialize404Page();