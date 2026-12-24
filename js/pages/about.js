
/* =========================================
   ANAS ALFEKY — ABOUT PAGE
   About Page Controller
========================================= */

import {
    initializeLanguage,
    getLanguage,
    onLanguageChange
} from "../core/language.js";

import { initializeTheme } from "../core/theme.js";

import { initializeAuth } from "../core/auth.js";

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
    refreshScroll,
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


/* =========================================
   STATE
========================================= */

let isInitialized = false;
let languageUnsubscribe = null;


/* =========================================
   TRANSLATIONS
========================================= */

const ABOUT_CONTENT = {

    en: {

        pageTitle: "About — Anas Alfeky",

        description:
            "Discover the story, perspective and personal approach behind Anas Alfeky's digital portfolio.",

        eyebrow: "BEYOND THE SURFACE",

        heroLine1: "THE PERSON",
        heroLine2: "BEHIND THE IDEAS.",

        heroDescription:
            "Every journey has a story. This is a space to share mine, one idea and one experience at a time.",


        profileLabel: "A PERSONAL INTRODUCTION",

        profileTitle: "Hello, I'm Anas.",

        profileText1:
            "I'm building this space as a reflection of my interests, ideas and the things I create.",

        profileText2:
            "More than a collection of pages, this portfolio is an evolving record of exploration, learning and creative work.",


        philosophyLabel: "A WAY OF THINKING",

        philosophyText1: "Good ideas deserve",
        philosophyText2: "thoughtful execution.",


        approachLabel: "HOW I APPROACH THINGS",

        approachTitle: "The details make the difference.",

        approach1Title: "Curiosity",

        approach1Text:
            "Asking questions, exploring perspectives and staying open to new possibilities.",

        approach2Title: "Intentionality",

        approach2Text:
            "Giving every decision a reason and every detail a purpose.",

        approach3Title: "Evolution",

        approach3Text:
            "Treating every experience as an opportunity to learn and improve.",


        timelineLabel: "THE JOURNEY",

        timelineTitle: "Every chapter starts somewhere.",

        timelineNote:
            "This section will grow with real milestones and experiences.",

        timeline1Title: "The beginning",

        timeline1Text:
            "Every personal journey begins with curiosity and the desire to explore.",

        timeline2Title: "The exploration",

        timeline2Text:
            "A continuing process of discovering interests, learning and creating.",

        timeline3Title: "What comes next",

        timeline3Text:
            "The next chapters are still being written.",


        contactLabel: "LET'S CONNECT",

        contactTitle1: "SOMETHING",

        contactTitle2: "TO DISCUSS?",

        contactLink: "Get in touch"

    },


    ar: {

        pageTitle: "من أنا — أنس الفقي",

        description:
            "اكتشف القصة والرؤية والطريقة الشخصية وراء الموقع الرقمي لأنس الفقي.",

        eyebrow: "ما وراء التفاصيل",

        heroLine1: "الشخص",
        heroLine2: "وراء الأفكار.",

        heroDescription:
            "كل رحلة لها حكاية. وهذه مساحة لمشاركة حكايتي، فكرة وتجربة في كل مرة.",


        profileLabel: "مقدمة شخصية",

        profileTitle: "أهلاً، أنا أنس.",

        profileText1:
            "أعمل على بناء هذه المساحة لتعكس اهتماماتي وأفكاري والأشياء التي أقدمها.",

        profileText2:
            "هذا الموقع ليس مجرد مجموعة من الصفحات، بل مساحة متجددة توثق الاستكشاف والتعلم والعمل الإبداعي.",


        philosophyLabel: "طريقة في التفكير",

        philosophyText1: "الأفكار الجيدة تستحق",
        philosophyText2: "تنفيذاً مدروساً.",


        approachLabel: "كيف أتعامل مع الأشياء",

        approachTitle: "التفاصيل هي ما يصنع الفرق.",

        approach1Title: "الفضول",

        approach1Text:
            "طرح الأسئلة واستكشاف وجهات النظر والانفتاح على الإمكانيات الجديدة.",

        approach2Title: "الاهتمام بالتفاصيل",

        approach2Text:
            "أن يكون لكل قرار سبب، ولكل تفصيلة هدف.",

        approach3Title: "التطور",

        approach3Text:
            "التعامل مع كل تجربة باعتبارها فرصة للتعلم والتحسن.",


        timelineLabel: "الرحلة",

        timelineTitle: "كل فصل يبدأ من مكان ما.",

        timelineNote:
            "سيكبر هذا القسم مع إضافة المحطات والتجارب الحقيقية.",

        timeline1Title: "البداية",

        timeline1Text:
            "كل رحلة شخصية تبدأ بالفضول والرغبة في الاستكشاف.",

        timeline2Title: "مرحلة الاستكشاف",

        timeline2Text:
            "رحلة مستمرة لاكتشاف الاهتمامات والتعلم وصناعة الأشياء.",

        timeline3Title: "ما القادم؟",

        timeline3Text:
            "الفصول القادمة لا تزال قيد الكتابة.",


        contactLabel: "لنتواصل",

        contactTitle1: "هل لديك",

        contactTitle2: "شيء لنناقشه؟",

        contactLink: "تواصل معي"

    }

};


/* =========================================
   CONTENT HELPERS
========================================= */

function getContent() {

    const language = getLanguage();

    return ABOUT_CONTENT[language] || ABOUT_CONTENT.en;

}


/* =========================================
   UPDATE TEXT
========================================= */

function updateText(selector, value) {

    const element = document.querySelector(selector);

    if (!element) return;

    element.textContent = value;

}


/* =========================================
   UPDATE PAGE METADATA
========================================= */

function updateMetadata(content) {

    document.title = content.pageTitle;

    const description = document.querySelector(
        'meta[name="description"]'
    );

    if (description) {
        description.setAttribute(
            "content",
            content.description
        );
    }

    const ogTitle = document.querySelector(
        'meta[property="og:title"]'
    );

    if (ogTitle) {
        ogTitle.setAttribute(
            "content",
            content.pageTitle
        );
    }

    const ogDescription = document.querySelector(
        'meta[property="og:description"]'
    );

    if (ogDescription) {
        ogDescription.setAttribute(
            "content",
            content.description
        );
    }

}


/* =========================================
   UPDATE PAGE CONTENT
========================================= */

function updateAboutContent() {

    const content = getContent();

    updateMetadata(content);


    /* HERO */

    updateText(
        ".about-hero__eyebrow span",
        content.eyebrow
    );

    updateText(
        '[data-i18n="aboutPage.heroLine1"]',
        content.heroLine1
    );

    updateText(
        '[data-i18n="aboutPage.heroLine2"]',
        content.heroLine2
    );

    updateText(
        ".about-hero__description",
        content.heroDescription
    );


    /* PROFILE */

    updateText(
        ".about-profile__label",
        content.profileLabel
    );

    updateText(
        ".about-profile__title",
        content.profileTitle
    );

    const profileParagraphs = document.querySelectorAll(
        ".about-profile__text"
    );

    if (profileParagraphs[0]) {
        profileParagraphs[0].textContent =
            content.profileText1;
    }

    if (profileParagraphs[1]) {
        profileParagraphs[1].textContent =
            content.profileText2;
    }


    /* PHILOSOPHY */

    updateText(
        ".about-philosophy__label",
        content.philosophyLabel
    );

    const philosophySpans = document.querySelectorAll(
        ".about-philosophy__quote span"
    );

    if (philosophySpans[0]) {
        philosophySpans[0].textContent =
            content.philosophyText1;
    }

    if (philosophySpans[1]) {
        philosophySpans[1].textContent =
            content.philosophyText2;
    }


    /* APPROACH */

    updateText(
        ".about-approach__heading .about-profile__label",
        content.approachLabel
    );

    updateText(
        ".about-approach__title",
        content.approachTitle
    );

    const approachItems = document.querySelectorAll(
        ".about-approach__item"
    );

    const approachData = [
        {
            title: content.approach1Title,
            text: content.approach1Text
        },
        {
            title: content.approach2Title,
            text: content.approach2Text
        },
        {
            title: content.approach3Title,
            text: content.approach3Text
        }
    ];

    approachItems.forEach((item, index) => {

        const data = approachData[index];

        if (!data) return;

        const title = item.querySelector("h3");
        const description = item.querySelector("p");

        if (title) title.textContent = data.title;

        if (description) {
            description.textContent = data.text;
        }

    });


    /* TIMELINE */

    updateText(
        ".about-timeline__header .about-profile__label",
        content.timelineLabel
    );

    updateText(
        ".about-timeline__title",
        content.timelineTitle
    );

    updateText(
        ".about-timeline__note",
        content.timelineNote
    );

    const timelineItems = document.querySelectorAll(
        ".about-timeline__item"
    );

    const timelineData = [
        {
            title: content.timeline1Title,
            text: content.timeline1Text
        },
        {
            title: content.timeline2Title,
            text: content.timeline2Text
        },
        {
            title: content.timeline3Title,
            text: content.timeline3Text
        }
    ];

    timelineItems.forEach((item, index) => {

        const data = timelineData[index];

        if (!data) return;

        const title = item.querySelector("h3");
        const description = item.querySelector("p");

        if (title) title.textContent = data.title;

        if (description) {
            description.textContent = data.text;
        }

    });


    /* CONTACT */

    updateText(
        ".about-contact__label",
        content.contactLabel
    );

    const contactSpans = document.querySelectorAll(
        ".about-contact__title span"
    );

    if (contactSpans[0]) {
        contactSpans[0].textContent =
            content.contactTitle1;
    }

    if (contactSpans[1]) {
        contactSpans[1].textContent =
            content.contactTitle2;
    }

    updateText(
        ".about-contact__action > span:first-child",
        content.contactLink
    );

}


/* =========================================
   BACK TO TOP
========================================= */

function initializeBackToTop() {

    const buttons = document.querySelectorAll(
        "[data-back-to-top]"
    );

    buttons.forEach(button => {

        button.addEventListener("click", () => {

            window.scrollTo({

                top: 0,

                behavior: window.matchMedia(
                    "(prefers-reduced-motion: reduce)"
                ).matches ? "auto" : "smooth"

            });

        });

    });

}


/* =========================================
   LANGUAGE CHANGE
========================================= */

function handleLanguageChange() {

    updateAboutContent();

    refreshScroll();

    refreshAnimations();

}


/* =========================================
   INITIALIZATION
========================================= */

async function initializeAboutPage() {

    if (isInitialized) return;

    isInitialized = true;


    initializeLanguage();

    initializeTheme();


    try {

        await initializeAuth();

    } catch (error) {

        console.warn(
            "[About] Authentication initialization skipped:",
            error.message
        );

    }


    initializeHeader();

    initializeFooter();


    updateAboutContent();


    initializeScroll();

    initializeCursor();

    initializePageTransitions();

    initializeAnimations();

    initializeBackToTop();


    languageUnsubscribe = onLanguageChange(
        handleLanguageChange
    );


    document.dispatchEvent(
        new CustomEvent("about:initialized")
    );

}


/* =========================================
   CLEANUP
========================================= */

function destroyAboutPage() {

    if (!isInitialized) return;


    if (languageUnsubscribe) {

        languageUnsubscribe();

        languageUnsubscribe = null;

    }


    destroyHeader();

    destroyFooter();

    destroyScroll();

    destroyCursor();

    destroyPageTransitions();

    destroyAnimations();


    isInitialized = false;

}


/* =========================================
   BOOTSTRAP
========================================= */

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initializeAboutPage,
        { once: true }
    );

} else {

    initializeAboutPage();

}


window.addEventListener(
    "pagehide",
    destroyAboutPage
);