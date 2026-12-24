
/* =========================================
   ANAS ALFEKY — PAGE TRANSITIONS
   Cinematic Navigation Experience
========================================= */

/* =========================================
   CONFIGURATION
========================================= */

const CONFIG = {
    exitDuration: 550,
    enterDuration: 650,
    minimumNavigationDelay: 120
};

/* =========================================
   STATE
========================================= */

let initialized = false;
let isNavigating = false;

let transitionElement = null;
let navigationTimeout = null;

let pageShowHandler = null;
let clickHandler = null;

/* =========================================
   MOTION PREFERENCES
========================================= */

function prefersReducedMotion() {
    return window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;
}

/* =========================================
   TRANSITION ELEMENT
========================================= */

function getTransitionElement() {
    return document.querySelector("#page-transition");
}

function createTransitionElement() {
    let element = getTransitionElement();

    if (element) {
        return element;
    }

    element = document.createElement("div");

    element.id = "page-transition";
    element.className = "page-transition";

    element.setAttribute("aria-hidden", "true");

    element.innerHTML = `
        <div class="page-transition__inner">
            <span class="page-transition__name">
                ANAS<span>.</span>
            </span>

            <span class="page-transition__line"></span>
        </div>
    `;

    document.body.appendChild(element);

    return element;
}

/* =========================================
   TRANSITION STATES
========================================= */

function resetTransition() {
    if (!transitionElement) return;

    transitionElement.classList.remove(
        "is-active",
        "is-entering",
        "is-leaving"
    );

    transitionElement.removeAttribute("data-state");

    document.documentElement.classList.remove(
        "page-is-transitioning"
    );

    document.body.classList.remove(
        "page-is-transitioning"
    );
}

function activateTransition(state) {
    if (!transitionElement) {
        transitionElement = createTransitionElement();
    }

    transitionElement.classList.add("is-active");
    transitionElement.classList.remove(
        "is-entering",
        "is-leaving"
    );

    transitionElement.classList.add(
        state === "entering"
            ? "is-entering"
            : "is-leaving"
    );

    transitionElement.setAttribute(
        "data-state",
        state
    );

    document.documentElement.classList.add(
        "page-is-transitioning"
    );

    document.body.classList.add(
        "page-is-transitioning"
    );
}

/* =========================================
   LINK VALIDATION
========================================= */

function shouldIgnoreLink(event, link) {
    if (!link) return true;

    if (event.defaultPrevented) return true;

    if (event.button !== 0) return true;

    if (
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
    ) {
        return true;
    }

    if (
        link.hasAttribute("download") ||
        link.hasAttribute("data-no-transition")
    ) {
        return true;
    }

    if (
        link.target &&
        link.target.toLowerCase() !== "_self"
    ) {
        return true;
    }

    if (
        link.hasAttribute("data-cursor") &&
        link.dataset.cursor === "hide"
    ) {
        return true;
    }

    const href = link.getAttribute("href");

    if (
        !href ||
        href.startsWith("#") ||
        href.startsWith("mailto:") ||
        href.startsWith("tel:") ||
        href.startsWith("javascript:")
    ) {
        return true;
    }

    let destination;

    try {
        destination = new URL(href, window.location.href);
    } catch {
        return true;
    }

    if (destination.origin !== window.location.origin) {
        return true;
    }

    if (
        destination.pathname === window.location.pathname &&
        destination.search === window.location.search
    ) {
        return true;
    }

    return false;
}

/* =========================================
   NAVIGATION
========================================= */

function navigateTo(url) {
    if (isNavigating) return;

    isNavigating = true;

    if (prefersReducedMotion()) {
        window.location.assign(url);
        return;
    }

    activateTransition("leaving");

    document.dispatchEvent(
        new CustomEvent("page:leaving", {
            detail: { url }
        })
    );

    navigationTimeout = window.setTimeout(() => {
        window.location.assign(url);
    }, CONFIG.exitDuration);
}

/* =========================================
   CLICK HANDLER
========================================= */

function handleDocumentClick(event) {
    const link = event.target.closest("a");

    if (shouldIgnoreLink(event, link)) {
        return;
    }

    const destination = new URL(
        link.href,
        window.location.href
    );

    event.preventDefault();

    if (prefersReducedMotion()) {
        navigateTo(destination.href);
        return;
    }

    const startTime = performance.now();

    const remainingDelay = Math.max(
        0,
        CONFIG.minimumNavigationDelay -
        (performance.now() - startTime)
    );

    if (remainingDelay > 0) {
        window.setTimeout(() => {
            navigateTo(destination.href);
        }, remainingDelay);
    } else {
        navigateTo(destination.href);
    }
}

/* =========================================
   PAGE ENTRY
========================================= */

function initializePageEntry() {
    transitionElement = getTransitionElement();

    if (!transitionElement) {
        return;
    }

    if (prefersReducedMotion()) {
        resetTransition();
        return;
    }

    activateTransition("entering");

    window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
            navigationTimeout = window.setTimeout(() => {
                resetTransition();

                document.dispatchEvent(
                    new CustomEvent("page:entered")
                );
            }, CONFIG.enterDuration);
        });
    });
}

/* =========================================
   BROWSER HISTORY SUPPORT
========================================= */

function handlePageShow() {
    isNavigating = false;

    if (navigationTimeout !== null) {
        window.clearTimeout(navigationTimeout);
        navigationTimeout = null;
    }

    transitionElement = getTransitionElement();

    resetTransition();
}

/* =========================================
   INITIALIZATION
========================================= */

export function initializePageTransitions() {
    if (initialized) {
        destroyPageTransitions();
    }

    transitionElement = getTransitionElement();

    if (!transitionElement) {
        transitionElement = createTransitionElement();
    }

    clickHandler = handleDocumentClick;
    pageShowHandler = handlePageShow;

    document.addEventListener(
        "click",
        clickHandler
    );

    window.addEventListener(
        "pageshow",
        pageShowHandler
    );

    initializePageEntry();

    initialized = true;
}

/* =========================================
   PUBLIC NAVIGATION API
========================================= */

export function transitionTo(url) {
    if (!url) return;

    let destination;

    try {
        destination = new URL(
            url,
            window.location.href
        );
    } catch {
        return;
    }

    if (destination.origin !== window.location.origin) {
        window.location.assign(destination.href);
        return;
    }

    navigateTo(destination.href);
}

/* =========================================
   CLEANUP
========================================= */

export function destroyPageTransitions() {
    if (clickHandler) {
        document.removeEventListener(
            "click",
            clickHandler
        );
    }

    if (pageShowHandler) {
        window.removeEventListener(
            "pageshow",
            pageShowHandler
        );
    }

    if (navigationTimeout !== null) {
        window.clearTimeout(navigationTimeout);
        navigationTimeout = null;
    }

    resetTransition();

    clickHandler = null;
    pageShowHandler = null;
    transitionElement = null;

    isNavigating = false;
    initialized = false;
}