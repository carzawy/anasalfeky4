
/* =========================================
   ANAS ALFEKY — PROJECTS PAGE
   File: js/pages/projects.js
========================================= */

import {
    initializeLanguage,
    getLanguage,
    onLanguageChange
} from "../core/language.js";

import {
    initializeTheme
} from "../core/theme.js";

import {
    initializeAuth
} from "../core/auth.js";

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
   CONFIGURATION
========================================= */

const CONFIG = {
    pageName: "projects",
    selectors: {
        grid: "#projects-grid",
        emptyState: "[data-projects-empty]",
        count: "#projects-count",
        filters: ".projects-filter",
        backToTop: "#back-to-top"
    }
};


/* =========================================
   TRANSLATIONS
========================================= */

const TRANSLATIONS = {

    en: {
        documentTitle: "Projects — Anas Alfeky",

        heroEyebrow: "THE CREATIVE ARCHIVE",
        heroTitle: "A collection",
        heroTitleAccent: "of ideas.",
        heroDescription:
            "A growing collection of digital work, creative explorations, and ideas brought to life through design and technology.",
        heroMetaLeft: "SELECTED WORK",
        heroMetaRight: "2026 — PRESENT",

        archiveLabel: "THE ARCHIVE",
        archiveTitle: "Selected work",
        projectCount: "PROJECTS",

        filterLabel: "FILTER BY",
        filterAll: "All",
        filterDesign: "Design",
        filterDevelopment: "Development",
        filterExperiments: "Experiments",

        emptyEyebrow: "THE STORY IS JUST BEGINNING",
        emptyTitle: "Nothing here. Yet.",
        emptyDescription:
            "This space is being prepared for future work. New projects and creative explorations will appear here as they come to life.",

        noteMarker: "NOTE / 001",
        noteText:
            "Every project starts with a question. The interesting part is discovering where it leads.",

        contactEyebrow: "HAVE SOMETHING IN MIND?",
        contactTitle: "Let's create",
        contactTitleAccent: "something meaningful.",
        contactDescription:
            "Have an idea, a challenge, or an interesting opportunity? Let's start a conversation.",
        contactButton: "Start a conversation",

        backToTop: "Back to top",
        filterEmpty: "No projects found in this category."
    },

    ar: {
        documentTitle: "المشاريع — أنس الفقي",

        heroEyebrow: "أرشيف الإبداع",
        heroTitle: "مجموعة",
        heroTitleAccent: "من الأفكار.",
        heroDescription:
            "مجموعة متنامية من الأعمال الرقمية والتجارب الإبداعية والأفكار التي تتحول إلى واقع من خلال التصميم والتكنولوجيا.",
        heroMetaLeft: "أعمال مختارة",
        heroMetaRight: "٢٠٢٦ — الآن",

        archiveLabel: "الأرشيف",
        archiveTitle: "أعمال مختارة",
        projectCount: "مشاريع",

        filterLabel: "تصفية حسب",
        filterAll: "الكل",
        filterDesign: "التصميم",
        filterDevelopment: "التطوير",
        filterExperiments: "التجارب",

        emptyEyebrow: "الحكاية لسه في بدايتها",
        emptyTitle: "لا يوجد شيء هنا... حتى الآن.",
        emptyDescription:
            "يتم تجهيز هذه المساحة للأعمال القادمة. ستظهر هنا المشاريع والتجارب الإبداعية الجديدة عندما تصبح جاهزة.",

        noteMarker: "ملاحظة / ٠٠١",
        noteText:
            "كل مشروع يبدأ بسؤال. والجزء الممتع هو اكتشاف الطريق الذي سيقودنا إليه.",

        contactEyebrow: "لديك فكرة؟",
        contactTitle: "دعنا نصنع",
        contactTitleAccent: "شيئاً له معنى.",
        contactDescription:
            "هل لديك فكرة أو تحدٍ أو فرصة مثيرة للاهتمام؟ دعنا نبدأ الحديث.",
        contactButton: "ابدأ محادثة",

        backToTop: "العودة للأعلى",
        filterEmpty: "لا توجد مشاريع في هذا التصنيف."
    }

};


/* =========================================
   STATE
========================================= */

let currentLanguage = "en";
let activeFilter = "all";

let projects = [];

let initialized = false;
let unsubscribeLanguage = null;


/* =========================================
   HELPERS
========================================= */

function getTranslation(key) {

    const language = TRANSLATIONS[currentLanguage];

    return language?.[key] ?? TRANSLATIONS.en[key] ?? "";
}


function getElement(selector) {

    return document.querySelector(selector);
}


function setText(selector, value) {

    const element = getElement(selector);

    if (!element) return;

    element.textContent = value;
}


function setDocumentMetadata() {

    document.title = getTranslation("documentTitle");

    const description = document.querySelector(
        'meta[name="description"]'
    );

    if (description) {

        description.setAttribute(
            "content",
            currentLanguage === "ar"
                ? "استكشف الأعمال والمشاريع والتجارب الرقمية الخاصة بأنس الفقي."
                : "Explore selected projects, creative work, and experiments by Anas Alfeky."
        );

    }

}


function setLanguageAttributes() {

    const root = document.documentElement;

    root.lang = currentLanguage;

    root.dir = currentLanguage === "ar" ? "rtl" : "ltr";

    document.body.lang = currentLanguage;

}


/* =========================================
   LANGUAGE RENDERING
========================================= */

function renderLanguage() {

    currentLanguage = getLanguage();

    setLanguageAttributes();
    setDocumentMetadata();

    /* Hero */

    setText(
        ".projects-hero__eyebrow span:last-child",
        getTranslation("heroEyebrow")
    );

    const heroTitle = getElement(".projects-hero__title");

    if (heroTitle) {

        heroTitle.replaceChildren();

        heroTitle.append(
            document.createTextNode(
                `${getTranslation("heroTitle")} `
            )
        );

        const accent = document.createElement("span");

        accent.className = "projects-hero__title-accent";

        accent.textContent = getTranslation("heroTitleAccent");

        heroTitle.append(accent);

    }


    setText(
        ".projects-hero__description",
        getTranslation("heroDescription")
    );

    const heroMeta = document.querySelectorAll(
        ".projects-hero__meta span"
    );

    if (heroMeta.length >= 3) {

        heroMeta[0].textContent = getTranslation("heroMetaLeft");

        heroMeta[2].textContent = getTranslation("heroMetaRight");

    }


    /* Archive */

    setText(
        ".projects-archive__label",
        getTranslation("archiveLabel")
    );

    setText(
        ".projects-archive__title",
        getTranslation("archiveTitle")
    );

    setText(
        ".projects-archive__count-label",
        getTranslation("projectCount")
    );


    /* Filters */

    setText(
        ".projects-filters__label",
        getTranslation("filterLabel")
    );

    const filterTranslations = {
        all: "filterAll",
        design: "filterDesign",
        development: "filterDevelopment",
        experiments: "filterExperiments"
    };

    document.querySelectorAll(CONFIG.selectors.filters).forEach(button => {

        const key = button.dataset.filter;

        const translationKey = filterTranslations[key];

        if (!translationKey) return;

        button.textContent = getTranslation(translationKey);

    });


    /* Empty state */

    setText(
        ".projects-empty__eyebrow",
        getTranslation("emptyEyebrow")
    );

    setText(
        ".projects-empty__title",
        getTranslation("emptyTitle")
    );

    setText(
        ".projects-empty__description",
        getTranslation("emptyDescription")
    );


    /* Note */

    setText(
        ".projects-note__marker",
        getTranslation("noteMarker")
    );

    setText(
        ".projects-note__text",
        getTranslation("noteText")
    );


    /* Contact */

    setText(
        ".projects-contact__eyebrow",
        getTranslation("contactEyebrow")
    );

    const contactTitle = getElement(
        ".projects-contact__title"
    );

    if (contactTitle) {

        contactTitle.replaceChildren();

        contactTitle.append(
            document.createTextNode(
                `${getTranslation("contactTitle")} `
            )
        );

        const accent = document.createElement("span");

        accent.textContent = getTranslation("contactTitleAccent");

        contactTitle.append(accent);

    }

    setText(
        ".projects-contact__description",
        getTranslation("contactDescription")
    );

    setText(
        ".projects-contact__button span:first-child",
        getTranslation("contactButton")
    );


    /* Accessibility */

    const backToTop = getElement(
        CONFIG.selectors.backToTop
    );

    if (backToTop) {

        backToTop.setAttribute(
            "aria-label",
            getTranslation("backToTop")
        );

    }


    renderProjects();

}


/* =========================================
   PROJECT DATA
========================================= */

/*
    Projects are intentionally empty.

    Real projects will be loaded from Supabase
    when the projects database structure is ready.

    Expected future project properties:

    {
        id,
        title,
        slug,
        category,
        description,
        cover_image,
        project_url,
        featured,
        display_order,
        published
    }
*/


function getFilteredProjects() {

    if (activeFilter === "all") {

        return projects;

    }

    return projects.filter(project => {

        return project.category === activeFilter;

    });

}


/* =========================================
   PROJECT COUNT
========================================= */

function updateProjectCount(count) {

    const container = getElement(
        CONFIG.selectors.count
    );

    if (!container) return;

    const number = container.querySelector(
        ".projects-archive__count-number"
    );

    if (!number) return;

    number.textContent = String(count).padStart(2, "0");

}


/* =========================================
   EMPTY STATE
========================================= */

function renderEmptyState(message = "") {

    const emptyState = getElement(
        CONFIG.selectors.emptyState
    );

    if (!emptyState) return;

    emptyState.hidden = false;

    const title = emptyState.querySelector(
        ".projects-empty__title"
    );

    const description = emptyState.querySelector(
        ".projects-empty__description"
    );

    if (message && title) {

        title.textContent = message;

        if (description) {
            description.textContent = "";
        }

    } else {

        if (title) {
            title.textContent = getTranslation("emptyTitle");
        }

        if (description) {
            description.textContent = getTranslation("emptyDescription");
        }

    }

}


/* =========================================
   PROJECT RENDERING
========================================= */

function renderProjects() {

    const grid = getElement(CONFIG.selectors.grid);

    if (!grid) return;

    const filteredProjects = getFilteredProjects();

    grid.replaceChildren();

    updateProjectCount(filteredProjects.length);

    if (filteredProjects.length === 0) {

        if (projects.length > 0) {

            renderEmptyState(
                getTranslation("filterEmpty")
            );

        } else {

            renderEmptyState();

        }

        return;

    }

    const emptyState = getElement(
        CONFIG.selectors.emptyState
    );

    if (emptyState) {
        emptyState.hidden = true;
    }

    filteredProjects.forEach(project => {

        const card = createProjectCard(project);

        if (card) {
            grid.append(card);
        }

    });

    refreshScroll();
    refreshAnimations();

}


/* =========================================
   PROJECT CARD
========================================= */

function createProjectCard(project) {

    if (!project || !project.id) return null;

    const article = document.createElement("article");

    article.className = "project-card";

    article.dataset.category = project.category || "";

    const link = document.createElement("a");

    link.className = "project-card__link";

    link.href = project.slug
        ? `project-details.html?slug=${encodeURIComponent(project.slug)}`
        : "#";

    link.setAttribute(
        "aria-label",
        project.title || "View project"
    );


    const imageWrapper = document.createElement("div");

    imageWrapper.className = "project-card__image";


    if (project.cover_image) {

        const image = document.createElement("img");

        image.src = project.cover_image;

        image.alt = project.title || "";

        image.loading = "lazy";

        image.decoding = "async";

        imageWrapper.append(image);

    }


    const content = document.createElement("div");

    content.className = "project-card__content";


    const category = document.createElement("span");

    category.className = "project-card__category";

    category.textContent = project.category || "";


    const title = document.createElement("h3");

    title.className = "project-card__title";

    title.textContent = project.title || "";


    const description = document.createElement("p");

    description.className = "project-card__description";

    description.textContent = project.description || "";


    content.append(category, title, description);

    link.append(imageWrapper, content);

    article.append(link);

    return article;

}


/* =========================================
   FILTERS
========================================= */

function initializeFilters() {

    const filterButtons = document.querySelectorAll(
        CONFIG.selectors.filters
    );

    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            const selectedFilter = button.dataset.filter;

            if (!selectedFilter) return;

            activeFilter = selectedFilter;

            filterButtons.forEach(filterButton => {

                const isActive =
                    filterButton === button;

                filterButton.classList.toggle(
                    "is-active",
                    isActive
                );

                filterButton.setAttribute(
                    "aria-pressed",
                    String(isActive)
                );

            });

            renderProjects();

        });

    });

}


/* =========================================
   BACK TO TOP
========================================= */

function initializeBackToTop() {

    const button = getElement(
        CONFIG.selectors.backToTop
    );

    if (!button) return;

    button.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


/* =========================================
   LANGUAGE EVENTS
========================================= */

function initializeLanguageEvents() {

    if (unsubscribeLanguage) {

        unsubscribeLanguage();

        unsubscribeLanguage = null;

    }

    unsubscribeLanguage = onLanguageChange(() => {

        renderLanguage();

        refreshScroll();
        refreshAnimations();

    });

}


/* =========================================
   PAGE INITIALIZATION
========================================= */

async function initializeProjectsPage() {

    if (initialized) return;

    initialized = true;

    try {

        initializeLanguage();

        initializeTheme();

        await initializeAuth();

        initializeHeader();

        initializeFooter();

        initializeScroll();

        initializeCursor();

        initializePageTransitions();

        initializeAnimations();

        initializeFilters();

        initializeBackToTop();

        initializeLanguageEvents();

        renderLanguage();

        renderProjects();

        refreshScroll();

        refreshAnimations();

        document.dispatchEvent(
            new CustomEvent("projects:ready")
        );

    } catch (error) {

        console.error(
            "[Projects Page] Initialization failed:",
            error
        );

    }

}


/* =========================================
   CLEANUP
========================================= */

function destroyProjectsPage() {

    if (!initialized) return;

    initialized = false;

    if (unsubscribeLanguage) {

        unsubscribeLanguage();

        unsubscribeLanguage = null;

    }

    destroyHeader();

    destroyFooter();

    destroyScroll();

    destroyCursor();

    destroyPageTransitions();

    destroyAnimations();

}


/* =========================================
   PUBLIC API
========================================= */

export {
    initializeProjectsPage,
    destroyProjectsPage,
    renderProjects,
    getFilteredProjects
};


/* =========================================
   START
========================================= */

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initializeProjectsPage,
        { once: true }
    );

} else {

    initializeProjectsPage();

}