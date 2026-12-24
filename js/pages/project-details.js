
/* =========================================
   ANAS ALFEKY — PROJECT DETAILS
   File: js/pages/project-details.js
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
    getSupabase,
    isSupabaseConfigured
} from "../core/supabase.js";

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
    table: "projects",

    selectors: {
        loading: "#project-loading",
        notFound: "#project-not-found",
        content: "#project-content",

        title: "#project-title",
        shortDescription: "#project-short-description",

        heroImage: "#project-hero-image",
        coverImage: "#project-cover-image",

        overview: "#project-overview",
        overviewSecondary: "#project-overview-secondary",

        gallery: "#project-gallery",
        stack: "#project-stack",

        liveLink: "#project-live-link",

        previousLink: "#previous-project-link",
        nextLink: "#next-project-link"
    }
};


/* =========================================
   TRANSLATIONS
========================================= */

const TRANSLATIONS = {

    en: {
        documentTitle: "Project Details — Anas Alfeky",

        loading: "LOADING PROJECT",

        notFoundTitle: "Project not found.",
        notFoundDescription:
            "The project you're looking for may not exist, may have been removed, or may no longer be available.",

        backToProjects: "Back to projects",

        year: "YEAR",
        role: "ROLE",
        duration: "DURATION",

        projectPreview: "PROJECT PREVIEW",

        overview: "Overview",

        client: "CLIENT",
        services: "SERVICES",
        platform: "PLATFORM",

        theChallenge: "THE CHALLENGE",
        theApproach: "THE APPROACH",

        visualExploration: "VISUAL EXPLORATION",
        gallery: "Behind the work.",

        images: "IMAGES",

        toolsAndTechnologies: "TOOLS & TECHNOLOGIES",
        builtWith: "Built with intention.",

        experienceIt: "EXPERIENCE IT",
        visitProject: "See it in action.",
        visitDescription:
            "Explore the finished project and experience the result for yourself.",
        visitWebsite: "Visit website",

        previousProject: "PREVIOUS PROJECT",
        nextProject: "NEXT PROJECT",

        archive: "Back to archive",
        exploreMore: "Explore more",

        projectUnavailable:
            "This project is currently unavailable.",

        backToTop: "Back to top"
    },

    ar: {
        documentTitle: "تفاصيل المشروع — أنس الفقي",

        loading: "جاري تحميل المشروع",

        notFoundTitle: "المشروع غير موجود.",
        notFoundDescription:
            "المشروع الذي تبحث عنه غير متاح حالياً، أو ربما تم حذفه أو لم يعد منشوراً.",

        backToProjects: "العودة إلى المشاريع",

        year: "السنة",
        role: "الدور",
        duration: "المدة",

        projectPreview: "معاينة المشروع",

        overview: "نظرة عامة",

        client: "العميل",
        services: "الخدمات",
        platform: "المنصة",

        theChallenge: "التحدي",
        theApproach: "منهجية العمل",

        visualExploration: "استكشاف بصري",
        gallery: "ما وراء العمل.",

        images: "صور",

        toolsAndTechnologies: "الأدوات والتقنيات",
        builtWith: "صُنع باهتمام.",

        experienceIt: "اكتشف المشروع",
        visitProject: "شاهده بنفسك.",
        visitDescription:
            "استكشف المشروع النهائي وتعرّف على التجربة بنفسك.",
        visitWebsite: "زيارة الموقع",

        previousProject: "المشروع السابق",
        nextProject: "المشروع التالي",

        archive: "العودة إلى الأرشيف",
        exploreMore: "اكتشف المزيد",

        projectUnavailable:
            "هذا المشروع غير متاح حالياً.",

        backToTop: "العودة للأعلى"
    }

};


/* =========================================
   STATE
========================================= */

let currentLanguage = "en";

let currentProject = null;
let allProjects = [];

let unsubscribeLanguage = null;

let initialized = false;


/* =========================================
   HELPERS
========================================= */

function getElement(selector) {

    return document.querySelector(selector);

}


function getTranslation(key) {

    return (
        TRANSLATIONS[currentLanguage]?.[key] ??
        TRANSLATIONS.en[key] ??
        ""
    );

}


function getLocalizedValue(value) {

    if (value === null || value === undefined) {
        return "";
    }

    if (typeof value === "string" || typeof value === "number") {
        return String(value);
    }

    if (typeof value === "object" && !Array.isArray(value)) {

        return (
            value[currentLanguage] ??
            value.en ??
            value.ar ??
            ""
        );

    }

    return "";

}


function setText(selector, value) {

    const element = getElement(selector);

    if (!element) return;

    element.textContent = value ?? "";

}


function setOptionalText(selector, value, parentSelector = null) {

    const element = getElement(selector);

    if (!element) return;

    const hasValue = Boolean(
        value !== null &&
        value !== undefined &&
        String(value).trim()
    );

    element.textContent = hasValue ? String(value) : "—";

    if (parentSelector) {

        const parent = getElement(parentSelector);

        if (parent) {
            parent.hidden = !hasValue;
        }

    }

}


function normalizeArray(value) {

    if (Array.isArray(value)) {
        return value;
    }

    return [];

}


function getProjectSlug() {

    const params = new URLSearchParams(
        window.location.search
    );

    return params.get("slug")?.trim() || "";

}


function setDocumentLanguage() {

    const root = document.documentElement;

    root.lang = currentLanguage;

    root.dir = currentLanguage === "ar" ? "rtl" : "ltr";

    document.body.lang = currentLanguage;

}


function setDocumentMetadata(project = null) {

    const title = project
        ? `${getLocalizedValue(project.title)} — Anas Alfeky`
        : getTranslation("documentTitle");

    document.title = title;

    const description = project
        ? getLocalizedValue(
            project.short_description || project.description
        )
        : getTranslation("notFoundDescription");

    const descriptionMeta = document.querySelector(
        'meta[name="description"]'
    );

    if (descriptionMeta) {

        descriptionMeta.setAttribute(
            "content",
            description
        );

    }

    const ogTitle = document.querySelector(
        'meta[property="og:title"]'
    );

    if (ogTitle) {

        ogTitle.setAttribute(
            "content",
            title
        );

    }

    const ogDescription = document.querySelector(
        'meta[property="og:description"]'
    );

    if (ogDescription) {

        ogDescription.setAttribute(
            "content",
            description
        );

    }

}


/* =========================================
   URL VALIDATION
========================================= */

function getSafeUrl(value) {

    if (!value || typeof value !== "string") {
        return "";
    }

    try {

        const url = new URL(value, window.location.origin);

        if (
            url.protocol !== "https:" &&
            url.protocol !== "http:"
        ) {
            return "";
        }

        return url.href;

    } catch {

        return "";

    }

}


/* =========================================
   PAGE STATES
========================================= */

function showLoading() {

    const loading = getElement(
        CONFIG.selectors.loading
    );

    const notFound = getElement(
        CONFIG.selectors.notFound
    );

    const content = getElement(
        CONFIG.selectors.content
    );

    if (loading) loading.hidden = false;

    if (notFound) {
        notFound.hidden = true;
        notFound.classList.remove("is-visible");
    }

    if (content) content.hidden = true;

}


function hideLoading() {

    const loading = getElement(
        CONFIG.selectors.loading
    );

    if (loading) {
        loading.hidden = true;
    }

}


function showNotFound() {

    hideLoading();

    const notFound = getElement(
        CONFIG.selectors.notFound
    );

    const content = getElement(
        CONFIG.selectors.content
    );

    if (content) {
        content.hidden = true;
    }

    if (notFound) {

        notFound.hidden = false;

        notFound.classList.add("is-visible");

    }

    setText(
        "#project-not-found-title",
        getTranslation("notFoundTitle")
    );

    setText(
        ".project-not-found__description",
        getTranslation("notFoundDescription")
    );

    setDocumentMetadata();

}


function showProjectContent() {

    hideLoading();

    const notFound = getElement(
        CONFIG.selectors.notFound
    );

    const content = getElement(
        CONFIG.selectors.content
    );

    if (notFound) {

        notFound.hidden = true;

        notFound.classList.remove("is-visible");

    }

    if (content) {
        content.hidden = false;
    }

}


/* =========================================
   STATIC TRANSLATIONS
========================================= */

function renderStaticTranslations() {

    document.querySelectorAll("[data-project-i18n]").forEach(element => {

        const key = element.dataset.projectI18n;

        const translation = getTranslation(key);

        if (translation) {
            element.textContent = translation;
        }

    });

    setText(
        ".project-details-loading__text",
        getTranslation("loading")
    );

    setText(
        ".project-not-found__title",
        getTranslation("notFoundTitle")
    );

    setText(
        ".project-not-found__description",
        getTranslation("notFoundDescription")
    );

    const backToTop = getElement("#back-to-top");

    if (backToTop) {

        backToTop.setAttribute(
            "aria-label",
            getTranslation("backToTop")
        );

    }

}


/* =========================================
   PROJECT DATA — SUPABASE
========================================= */

async function fetchProject(slug) {

    if (!slug) {
        return null;
    }

    if (!isSupabaseConfigured()) {

        console.warn(
            "[Project Details] Supabase is not configured."
        );

        return null;

    }

    const supabase = getSupabase();

    if (!supabase) {
        return null;
    }

    const { data, error } = await supabase
        .from(CONFIG.table)
        .select("*")
        .eq("slug", slug)
        .eq("published", true)
        .maybeSingle();

    if (error) {

        console.error(
            "[Project Details] Failed to fetch project:",
            error
        );

        throw error;

    }

    return data || null;

}


/* =========================================
   PROJECT COLLECTION
========================================= */

async function fetchPublishedProjects() {

    if (!isSupabaseConfigured()) {
        return [];
    }

    const supabase = getSupabase();

    if (!supabase) {
        return [];
    }

    const { data, error } = await supabase
        .from(CONFIG.table)
        .select("id, slug, title, display_order, published")
        .eq("published", true)
        .order("display_order", { ascending: true });

    if (error) {

        console.error(
            "[Project Details] Failed to fetch project navigation:",
            error
        );

        return [];

    }

    return normalizeArray(data);

}


/* =========================================
   HERO RENDERING
========================================= */

function renderHero(project) {

    const title = getLocalizedValue(project.title);

    const description = getLocalizedValue(
        project.short_description || project.description
    );

    setText(
        CONFIG.selectors.title,
        title
    );

    setText(
        CONFIG.selectors.shortDescription,
        description
    );

    setText(
        "[data-project-category]",
        getLocalizedValue(project.category_label || project.category)
    );

    setText(
        "[data-project-year]",
        project.year || "—"
    );

    setText(
        "[data-project-role]",
        getLocalizedValue(project.role) || "—"
    );

    setText(
        "[data-project-duration]",
        getLocalizedValue(project.duration) || "—"
    );

    const imageUrl = getSafeUrl(
        project.cover_image || project.hero_image
    );

    const heroImage = getElement(
        CONFIG.selectors.heroImage
    );

    if (heroImage) {

        if (imageUrl) {

            heroImage.src = imageUrl;

            heroImage.alt = title;

            heroImage.hidden = false;

        } else {

            heroImage.removeAttribute("src");

            heroImage.hidden = true;

        }

    }

}


/* =========================================
   COVER RENDERING
========================================= */

function renderCover(project) {

    const coverUrl = getSafeUrl(
        project.cover_image
    );

    const image = getElement(
        CONFIG.selectors.coverImage
    );

    const section = getElement(
        "#project-cover-section"
    );

    if (!coverUrl) {

        if (section) {
            section.hidden = true;
        }

        return;

    }

    if (section) {
        section.hidden = false;
    }

    if (image) {

        image.src = coverUrl;

        image.alt = getLocalizedValue(project.title);

    }

    setText(
        "[data-project-cover-caption]",
        getLocalizedValue(project.cover_caption)
    );

}


/* =========================================
   OVERVIEW RENDERING
========================================= */

function renderOverview(project) {

    const overview = getLocalizedValue(
        project.overview || project.description
    );

    const secondary = getLocalizedValue(
        project.overview_secondary
    );

    setText(
        CONFIG.selectors.overview,
        overview
    );

    const secondaryElement = getElement(
        CONFIG.selectors.overviewSecondary
    );

    if (secondaryElement) {

        secondaryElement.textContent = secondary;

        secondaryElement.hidden = !secondary;

    }

    setOptionalText(
        "[data-project-client]",
        getLocalizedValue(project.client)
    );

    setOptionalText(
        "[data-project-services]",
        getLocalizedValue(project.services)
    );

    setOptionalText(
        "[data-project-platform]",
        getLocalizedValue(project.platform)
    );

}


/* =========================================
   CHALLENGE / APPROACH
========================================= */

function renderProjectStory(project) {

    const challengeTitle = getLocalizedValue(
        project.challenge_title
    );

    const challenge = getLocalizedValue(
        project.challenge
    );

    const approachTitle = getLocalizedValue(
        project.approach_title
    );

    const approach = getLocalizedValue(
        project.approach
    );

    const challengeSection = getElement(
        "#project-story-section"
    );

    const hasStory = Boolean(
        challenge || approach
    );

    if (challengeSection) {
        challengeSection.hidden = !hasStory;
    }

    setText(
        "#project-challenge-title",
        challengeTitle
    );

    setText(
        "#project-challenge",
        challenge
    );

    setText(
        "#project-approach-title",
        approachTitle
    );

    setText(
        "#project-approach",
        approach
    );

}


/* =========================================
   GALLERY RENDERING
========================================= */

function renderGallery(project) {

    const gallery = getElement(
        CONFIG.selectors.gallery
    );

    const section = getElement(
        "#project-gallery-section"
    );

    if (!gallery || !section) return;

    gallery.replaceChildren();

    const images = normalizeArray(
        project.gallery
    );

    const validImages = images
        .map(item => {

            if (typeof item === "string") {

                return {
                    url: item,
                    caption: ""
                };

            }

            if (!item || typeof item !== "object") {
                return null;
            }

            return {
                url: item.url || item.image_url,
                caption: getLocalizedValue(item.caption)
            };

        })
        .filter(item => getSafeUrl(item.url));


    if (validImages.length === 0) {

        section.hidden = true;

        return;

    }

    section.hidden = false;

    validImages.forEach((item, index) => {

        const figure = document.createElement("figure");

        figure.className = "project-gallery__item";

        if (index === 0) {

            figure.classList.add(
                "project-gallery__item--wide"
            );

        }

        const image = document.createElement("img");

        image.className = "project-gallery__image";

        image.src = getSafeUrl(item.url);

        image.alt = item.caption ||
            getLocalizedValue(project.title);

        image.loading = "lazy";

        image.decoding = "async";


        figure.append(image);


        if (item.caption) {

            const caption = document.createElement("figcaption");

            caption.className = "project-gallery__caption";

            caption.textContent = item.caption;

            figure.append(caption);

        }


        gallery.append(figure);

    });


    setText(
        "#project-gallery-counter",
        `${String(validImages.length).padStart(2, "0")} ${getTranslation("images")}`
    );

}


/* =========================================
   TECHNOLOGIES RENDERING
========================================= */

function renderTechnologies(project) {

    const container = getElement(
        CONFIG.selectors.stack
    );

    const section = getElement(
        "#project-stack-section"
    );

    if (!container || !section) return;

    container.replaceChildren();

    const technologies = normalizeArray(
        project.technologies || project.stack
    );

    const validTechnologies = technologies
        .map(item => getLocalizedValue(item))
        .filter(Boolean);


    if (validTechnologies.length === 0) {

        section.hidden = true;

        return;

    }

    section.hidden = false;

    validTechnologies.forEach(technology => {

        const item = document.createElement("span");

        item.className = "project-stack__item";

        item.textContent = technology;

        container.append(item);

    });

}


/* =========================================
   LIVE PROJECT LINK
========================================= */

function renderLiveLink(project) {

    const link = getElement(
        CONFIG.selectors.liveLink
    );

    const section = getElement(
        "#project-visit-section"
    );

    if (!link || !section) return;

    const url = getSafeUrl(
        project.project_url || project.live_url
    );

    if (!url) {

        section.hidden = true;

        return;

    }

    section.hidden = false;

    link.href = url;

    link.target = "_blank";

    link.rel = "noopener noreferrer";

}


/* =========================================
   PROJECT NAVIGATION
========================================= */

function renderProjectNavigation(project) {

    const previousLink = getElement(
        CONFIG.selectors.previousLink
    );

    const nextLink = getElement(
        CONFIG.selectors.nextLink
    );

    if (!previousLink || !nextLink) return;

    const currentIndex = allProjects.findIndex(item => {

        return item.id === project.id;

    });

    if (currentIndex === -1 || allProjects.length < 2) {

        previousLink.hidden = true;

        nextLink.hidden = true;

        return;

    }

    const previousProject = allProjects[currentIndex - 1] || null;

    const nextProject = allProjects[currentIndex + 1] || null;


    if (previousProject) {

        previousLink.hidden = false;

        previousLink.href =
            `project-details.html?slug=${encodeURIComponent(previousProject.slug)}`;

        setText(
            "#previous-project-title",
            getLocalizedValue(previousProject.title)
        );

    } else {

        previousLink.hidden = true;

    }


    if (nextProject) {

        nextLink.hidden = false;

        nextLink.href =
            `project-details.html?slug=${encodeURIComponent(nextProject.slug)}`;

        setText(
            "#next-project-title",
            getLocalizedValue(nextProject.title)
        );

    } else {

        nextLink.hidden = true;

    }

}


/* =========================================
   FULL PROJECT RENDER
========================================= */

function renderProject(project) {

    if (!project) {

        showNotFound();

        return;

    }

    currentProject = project;

    renderHero(project);

    renderCover(project);

    renderOverview(project);

    renderProjectStory(project);

    renderGallery(project);

    renderTechnologies(project);

    renderLiveLink(project);

    renderProjectNavigation(project);

    setDocumentMetadata(project);

    showProjectContent();

    refreshScroll();

    refreshAnimations();

}


/* =========================================
   LOAD PROJECT
========================================= */

async function loadProject() {

    showLoading();

    const slug = getProjectSlug();

    if (!slug) {

        showNotFound();

        return;

    }

    if (!isSupabaseConfigured()) {

        console.warn(
            "[Project Details] Configure Supabase before loading projects."
        );

        showNotFound();

        return;

    }

    try {

        const project = await fetchProject(slug);

        if (!project) {

            showNotFound();

            return;

        }

        currentProject = project;

        allProjects = await fetchPublishedProjects();

        renderProject(project);

    } catch (error) {

        console.error(
            "[Project Details] Could not load project:",
            error
        );

        showNotFound();

    }

}


/* =========================================
   LANGUAGE RENDERING
========================================= */

function renderLanguage() {

    currentLanguage = getLanguage();

    setDocumentLanguage();

    renderStaticTranslations();

    if (currentProject) {

        renderProject(currentProject);

    } else {

        setDocumentMetadata();

    }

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

    });

}


/* =========================================
   BACK TO TOP
========================================= */

function initializeBackToTop() {

    const button = getElement("#back-to-top");

    if (!button) return;

    button.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


/* =========================================
   PAGE INITIALIZATION
========================================= */

async function initializeProjectDetailsPage() {

    if (initialized) return;

    initialized = true;

    try {

        initializeLanguage();

        initializeTheme();

        initializeHeader();

        initializeFooter();

        initializeScroll();

        initializeCursor();

        initializePageTransitions();

        initializeAnimations();

        initializeBackToTop();

        initializeLanguageEvents();

        renderLanguage();

        await loadProject();

        refreshScroll();

        refreshAnimations();

        document.dispatchEvent(
            new CustomEvent("project-details:ready", {
                detail: {
                    project: currentProject
                }
            })
        );

    } catch (error) {

        console.error(
            "[Project Details] Page initialization failed:",
            error
        );

        showNotFound();

    }

}


/* =========================================
   CLEANUP
========================================= */

function destroyProjectDetailsPage() {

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
    initializeProjectDetailsPage,
    destroyProjectDetailsPage,
    loadProject,
    renderProject
};


/* =========================================
   START
========================================= */

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initializeProjectDetailsPage,
        { once: true }
    );

} else {

    initializeProjectDetailsPage();

}