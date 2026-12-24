
/* =========================================
   ANAS ALFEKY
   DIGITAL SIGNATURE
   LANGUAGE SYSTEM — V1.0
========================================= */


/* -----------------------------------------
   1. CONFIGURATION
----------------------------------------- */

const LANGUAGE_STORAGE_KEY = "anas_alfeky_language";

const DEFAULT_LANGUAGE = "en";

const SUPPORTED_LANGUAGES = ["en", "ar"];


/* -----------------------------------------
   2. TRANSLATIONS
----------------------------------------- */

const translations = {

    en: {

        /* GENERAL */
        "general.name": "Anas Alfeky",
        "general.loading": "Loading...",
        "general.readMore": "Read More",
        "general.viewAll": "View All",
        "general.back": "Back",
        "general.close": "Close",
        "general.home": "Home",

        /* NAVIGATION */
        "nav.home": "Home",
        "nav.about": "About",
        "nav.projects": "Projects",
        "nav.contact": "Contact",
        "nav.getInTouch": "Get in Touch",
        "nav.menu": "Open Menu",
        "nav.closeMenu": "Close Menu",

        /* HERO */
        "hero.availability": "Available for Opportunities",
        "hero.intro": "Independent Creative Professional",
        "hero.description": "I create thoughtful digital experiences by bringing creativity, technology, and strategy together.",
        "hero.viewWork": "Explore My Work",
        "hero.contact": "Let's Talk",
        "hero.locationLabel": "Based In",
        "hero.location": "Egypt",
        "hero.scroll": "Scroll to Explore",

        /* INTRODUCTION */
        "intro.label": "A LITTLE INTRODUCTION",
        "intro.title": "Creating with purpose. Building with intention.",
        "intro.description": "A multidisciplinary approach to solving problems and creating meaningful digital experiences.",

        /* PROJECTS */
        "projects.label": "SELECTED WORK",
        "projects.title": "Ideas into experiences.",
        "projects.description": "A selection of projects, experiments, and digital work.",
        "projects.viewAll": "Explore All Projects",
        "projects.emptyTitle": "The next chapter is being written.",
        "projects.emptyDescription": "Selected projects will appear here as they become ready to share.",
        "projects.viewProject": "View Project",

        /* ABOUT */
        "about.label": "BEHIND THE WORK",
        "about.title": "More than what I do.",
        "about.description": "The thinking, curiosity, and approach behind the work.",
        "about.readMore": "Discover More About Me",

        /* EXPERTISE */
        "expertise.label": "WHAT I BRING",
        "expertise.title": "A multidisciplinary perspective.",
        "expertise.description": "A combination of creative thinking, technical understanding, and problem-solving.",

        /* CONTACT */
        "contact.label": "HAVE SOMETHING IN MIND?",
        "contact.title": "Let's create something meaningful.",
        "contact.description": "Have an idea, a project, or an opportunity in mind? Let's start a conversation.",
        "contact.button": "Start a Conversation",

        /* FOOTER */
        "footer.copyright": "All rights reserved.",
        "footer.backToTop": "Back to Top",
        "footer.signature": "Designed with intention.",

        /* ACCESSIBILITY */
        "accessibility.skip": "Skip to content",
        "accessibility.backToTop": "Back to top",
        "accessibility.language": "Change language",
        "accessibility.theme": "Change appearance"

    },


    ar: {

        /* GENERAL */
        "general.name": "أنس الفقي",
        "general.loading": "جاري التحميل...",
        "general.readMore": "اقرأ المزيد",
        "general.viewAll": "عرض الكل",
        "general.back": "رجوع",
        "general.close": "إغلاق",
        "general.home": "الرئيسية",

        /* NAVIGATION */
        "nav.home": "الرئيسية",
        "nav.about": "عني",
        "nav.projects": "المشاريع",
        "nav.contact": "تواصل معي",
        "nav.getInTouch": "ابدأ التواصل",
        "nav.menu": "فتح القائمة",
        "nav.closeMenu": "إغلاق القائمة",

        /* HERO */
        "hero.availability": "متاح للفرص الجديدة",
        "hero.intro": "مبدع متعدد التخصصات",
        "hero.description": "أعمل على ابتكار تجارب رقمية مدروسة تجمع بين الإبداع والتكنولوجيا والتفكير الاستراتيجي.",
        "hero.viewWork": "استكشف أعمالي",
        "hero.contact": "لنتحدث",
        "hero.locationLabel": "مقر الإقامة",
        "hero.location": "مصر",
        "hero.scroll": "اكتشف المزيد",

        /* INTRODUCTION */
        "intro.label": "نبذة سريعة",
        "intro.title": "إبداع له هدف. وبناء له رؤية.",
        "intro.description": "منهج متعدد التخصصات لحل المشكلات وصناعة تجارب رقمية ذات قيمة ومعنى.",

        /* PROJECTS */
        "projects.label": "أعمال مختارة",
        "projects.title": "من الأفكار إلى التجارب.",
        "projects.description": "مجموعة من المشاريع والتجارب والأعمال الرقمية.",
        "projects.viewAll": "استكشف كل المشاريع",
        "projects.emptyTitle": "الفصل القادم قيد الكتابة.",
        "projects.emptyDescription": "ستظهر المشاريع المختارة هنا عندما تصبح جاهزة للمشاركة.",
        "projects.viewProject": "عرض المشروع",

        /* ABOUT */
        "about.label": "ما وراء العمل",
        "about.title": "أكثر من مجرد ما أفعله.",
        "about.description": "الأفكار والفضول والمنهج الذي يقف وراء العمل.",
        "about.readMore": "اكتشف المزيد عني",

        /* EXPERTISE */
        "expertise.label": "ما أقدمه",
        "expertise.title": "رؤية تجمع بين تخصصات متعددة.",
        "expertise.description": "مزيج من التفكير الإبداعي والفهم التقني والقدرة على حل المشكلات.",

        /* CONTACT */
        "contact.label": "هل لديك فكرة؟",
        "contact.title": "لنصنع شيئاً له معنى.",
        "contact.description": "هل لديك فكرة أو مشروع أو فرصة؟ يسعدني أن نبدأ حواراً.",
        "contact.button": "ابدأ المحادثة",

        /* FOOTER */
        "footer.copyright": "جميع الحقوق محفوظة.",
        "footer.backToTop": "العودة للأعلى",
        "footer.signature": "صُمم باهتمام وهدف.",

        /* ACCESSIBILITY */
        "accessibility.skip": "تخطَّ إلى المحتوى",
        "accessibility.backToTop": "العودة إلى الأعلى",
        "accessibility.language": "تغيير اللغة",
        "accessibility.theme": "تغيير المظهر"

    }

};


/* -----------------------------------------
   3. LANGUAGE HELPERS
----------------------------------------- */

function isSupportedLanguage(language) {
    return SUPPORTED_LANGUAGES.includes(language);
}


function getSavedLanguage() {

    try {

        const savedLanguage = localStorage.getItem(
            LANGUAGE_STORAGE_KEY
        );

        if (isSupportedLanguage(savedLanguage)) {
            return savedLanguage;
        }

    } catch (error) {

        console.warn(
            "Language preference could not be accessed.",
            error
        );

    }

    return DEFAULT_LANGUAGE;
}


/* -----------------------------------------
   4. GET CURRENT LANGUAGE
----------------------------------------- */

export function getLanguage() {

    return document.documentElement.lang || DEFAULT_LANGUAGE;

}


/* -----------------------------------------
   5. GET CURRENT DIRECTION
----------------------------------------- */

export function getDirection() {

    return getLanguage() === "ar" ? "rtl" : "ltr";

}


/* -----------------------------------------
   6. TRANSLATION FUNCTION
----------------------------------------- */

export function t(key, fallback = "") {

    const language = getLanguage();

    const currentTranslations = translations[language] || {};

    const defaultTranslations = translations[DEFAULT_LANGUAGE] || {};

    return (
        currentTranslations[key] ??
        defaultTranslations[key] ??
        fallback ??
        key
    );

}


/* -----------------------------------------
   7. APPLY TRANSLATIONS
----------------------------------------- */

export function applyTranslations(root = document) {

    if (!root) return;

    /* Text content */

    root.querySelectorAll("[data-i18n]").forEach(element => {

        const key = element.dataset.i18n;

        element.textContent = t(key);

    });


    /* Placeholder */

    root.querySelectorAll("[data-i18n-placeholder]").forEach(element => {

        const key = element.dataset.i18nPlaceholder;

        element.setAttribute(
            "placeholder",
            t(key)
        );

    });


    /* Accessibility label */

    root.querySelectorAll("[data-i18n-aria-label]").forEach(element => {

        const key = element.dataset.i18nAriaLabel;

        element.setAttribute(
            "aria-label",
            t(key)
        );

    });


    /* Title attribute */

    root.querySelectorAll("[data-i18n-title]").forEach(element => {

        const key = element.dataset.i18nTitle;

        element.setAttribute(
            "title",
            t(key)
        );

    });


    /* Document title */

    const titleElement = root.querySelector(
        "[data-i18n-document-title]"
    );

    if (titleElement) {

        document.title = t(
            titleElement.dataset.i18nDocumentTitle
        );

    }

}


/* -----------------------------------------
   8. APPLY LANGUAGE TO DOCUMENT
----------------------------------------- */

function updateDocumentLanguage(language) {

    const html = document.documentElement;

    const direction = language === "ar" ? "rtl" : "ltr";

    html.lang = language;
    html.dir = direction;

    document.body?.setAttribute("lang", language);

    document.dispatchEvent(
        new CustomEvent("language:changed", {
            detail: {
                language,
                direction
            }
        })
    );

}


/* -----------------------------------------
   9. SET LANGUAGE
----------------------------------------- */

export function setLanguage(language) {

    if (!isSupportedLanguage(language)) {

        console.warn(
            `Unsupported language: ${language}`
        );

        return false;

    }

    updateDocumentLanguage(language);

    try {

        localStorage.setItem(
            LANGUAGE_STORAGE_KEY,
            language
        );

    } catch (error) {

        console.warn(
            "Language preference could not be saved.",
            error
        );

    }

    applyTranslations();

    return true;

}


/* -----------------------------------------
   10. TOGGLE LANGUAGE
----------------------------------------- */

export function toggleLanguage() {

    const nextLanguage = getLanguage() === "en"
        ? "ar"
        : "en";

    return setLanguage(nextLanguage);

}


/* -----------------------------------------
   11. INITIALIZE LANGUAGE
----------------------------------------- */

export function initializeLanguage() {

    const language = getSavedLanguage();

    updateDocumentLanguage(language);

    applyTranslations();

    return language;

}


/* -----------------------------------------
   12. LANGUAGE CHANGE LISTENER
----------------------------------------- */

export function onLanguageChange(callback) {

    if (typeof callback !== "function") {
        return () => {};
    }

    const handler = event => {
        callback(event.detail);
    };

    document.addEventListener(
        "language:changed",
        handler
    );

    return () => {

        document.removeEventListener(
            "language:changed",
            handler
        );

    };

}


/* -----------------------------------------
   13. EXPORT SUPPORTED LANGUAGES
----------------------------------------- */

export function getSupportedLanguages() {

    return [...SUPPORTED_LANGUAGES];

}