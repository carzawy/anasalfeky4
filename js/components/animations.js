
/* =========================================
   ANAS ALFEKY — ANIMATION SYSTEM
   Motion & Interaction Engine
========================================= */

/* =========================================
   CONFIGURATION
========================================= */

const CONFIG = {
    revealThreshold: 0.12,
    revealRootMargin: "0px 0px -50px 0px",
    staggerDelay: 90,
    maxStaggerDelay: 700,
    parallaxStrength: 0.08,
    magneticStrength: 0.18,
    magneticLimit: 12
};

/* =========================================
   STATE
========================================= */

let initialized = false;

let revealObserver = null;
let mutationObserver = null;

let parallaxElements = [];
let magneticElements = [];

let animationFrame = null;

let pointerX = 0;
let pointerY = 0;

let motionMediaQuery = null;
let hoverMediaQuery = null;

let motionHandler = null;
let hoverHandler = null;

/* =========================================
   DEVICE PREFERENCES
========================================= */

function prefersReducedMotion() {
    return window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;
}

function supportsHover() {
    return window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    ).matches;
}

/* =========================================
   REVEAL ANIMATIONS
========================================= */

function revealElement(element) {
    if (!(element instanceof HTMLElement)) return;

    element.classList.add("is-visible");
    element.classList.add("is-revealed");

    element.removeAttribute("data-animation-pending");
}

function createRevealObserver() {
    if (revealObserver) {
        revealObserver.disconnect();
        revealObserver = null;
    }

    if (
        prefersReducedMotion() ||
        !("IntersectionObserver" in window)
    ) {
        document.querySelectorAll(
            "[data-animate], [data-reveal]"
        ).forEach(revealElement);

        return;
    }

    revealObserver = new IntersectionObserver(
        entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;

                revealElement(entry.target);

                revealObserver.unobserve(entry.target);
            });
        },
        {
            threshold: CONFIG.revealThreshold,
            rootMargin: CONFIG.revealRootMargin
        }
    );

    document.querySelectorAll(
        "[data-animate], [data-reveal]"
    ).forEach(element => {
        if (element.classList.contains("is-visible")) {
            return;
        }

        revealObserver.observe(element);
    });
}

/* =========================================
   STAGGER ANIMATIONS
========================================= */

function initializeStagger(root = document) {
    const groups = [];

    if (root instanceof Element && root.matches("[data-stagger]")) {
        groups.push(root);
    }

    root.querySelectorAll?.("[data-stagger]").forEach(group => {
        groups.push(group);
    });

    groups.forEach(group => {
        const children = Array.from(group.children);

        children.forEach((child, index) => {
            if (!(child instanceof HTMLElement)) return;

            const delay = Math.min(
                index * CONFIG.staggerDelay,
                CONFIG.maxStaggerDelay
            );

            child.style.setProperty(
                "--stagger-delay",
                `${delay}ms`
            );

            child.classList.add("stagger-item");

            if (prefersReducedMotion()) {
                revealElement(child);
            }
        });
    });
}

/* =========================================
   PARALLAX EFFECT
========================================= */

function initializeParallax(root = document) {
    parallaxElements = Array.from(
        root.querySelectorAll("[data-parallax]")
    );

    if (
        root instanceof Element &&
        root.matches("[data-parallax]")
    ) {
        parallaxElements.push(root);
    }

    if (prefersReducedMotion()) {
        parallaxElements.forEach(element => {
            element.style.removeProperty("--parallax-y");
        });

        return;
    }

    if (!supportsHover()) return;

    updateParallax();
}

function updateParallax() {
    if (prefersReducedMotion()) return;

    const viewportHeight = window.innerHeight;

    parallaxElements.forEach(element => {
        const rect = element.getBoundingClientRect();

        if (
            rect.bottom < 0 ||
            rect.top > viewportHeight
        ) {
            return;
        }

        const speed = Number(
            element.dataset.parallax || 0.5
        );

        const distanceFromCenter =
            rect.top + rect.height / 2 - viewportHeight / 2;

        const offset =
            -distanceFromCenter *
            CONFIG.parallaxStrength *
            speed;

        element.style.setProperty(
            "--parallax-y",
            `${offset.toFixed(2)}px`
        );
    });
}

/* =========================================
   MAGNETIC INTERACTION
========================================= */

function initializeMagnetic(root = document) {
    if (!supportsHover() || prefersReducedMotion()) {
        magneticElements = [];
        return;
    }

    magneticElements = Array.from(
        root.querySelectorAll("[data-magnetic]")
    );

    if (
        root instanceof Element &&
        root.matches("[data-magnetic]")
    ) {
        magneticElements.push(root);
    }
}

function handleMagneticMove(event) {
    if (!supportsHover() || prefersReducedMotion()) return;

    const target = event.target.closest("[data-magnetic]");

    if (!target) return;

    const rect = target.getBoundingClientRect();

    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const offsetX =
        (event.clientX - centerX) *
        CONFIG.magneticStrength;

    const offsetY =
        (event.clientY - centerY) *
        CONFIG.magneticStrength;

    const limitedX = Math.max(
        -CONFIG.magneticLimit,
        Math.min(CONFIG.magneticLimit, offsetX)
    );

    const limitedY = Math.max(
        -CONFIG.magneticLimit,
        Math.min(CONFIG.magneticLimit, offsetY)
    );

    target.style.setProperty(
        "--magnetic-x",
        `${limitedX.toFixed(2)}px`
    );

    target.style.setProperty(
        "--magnetic-y",
        `${limitedY.toFixed(2)}px`
    );

    target.classList.add("is-magnetic-active");
}

function handleMagneticLeave(event) {
    const target = event.target.closest("[data-magnetic]");

    if (!target) return;

    const relatedTarget = event.relatedTarget;

    if (relatedTarget && target.contains(relatedTarget)) {
        return;
    }

    resetMagneticElement(target);
}

function resetMagneticElement(element) {
    if (!(element instanceof HTMLElement)) return;

    element.style.setProperty("--magnetic-x", "0px");
    element.style.setProperty("--magnetic-y", "0px");

    element.classList.remove("is-magnetic-active");
}

function resetAllMagnetic() {
    magneticElements.forEach(resetMagneticElement);
}

/* =========================================
   PARALLAX EVENT HANDLING
========================================= */

function handleWindowScroll() {
    if (animationFrame !== null) return;

    animationFrame = requestAnimationFrame(() => {
        updateParallax();
        animationFrame = null;
    });
}

/* =========================================
   DYNAMIC CONTENT
========================================= */

function observeDynamicContent() {
    if (!("MutationObserver" in window)) return;

    mutationObserver?.disconnect();

    mutationObserver = new MutationObserver(mutations => {
        const addedElements = [];

        mutations.forEach(mutation => {
            mutation.addedNodes.forEach(node => {
                if (!(node instanceof Element)) return;

                addedElements.push(node);
            });
        });

        if (!addedElements.length) return;

        addedElements.forEach(element => {
            initializeStagger(element);
            initializeParallax(element);
            initializeMagnetic(element);
        });

        if (revealObserver) {
            addedElements.forEach(element => {
                if (
                    element.matches?.(
                        "[data-animate], [data-reveal]"
                    )
                ) {
                    revealObserver.observe(element);
                }

                element.querySelectorAll?.(
                    "[data-animate], [data-reveal]"
                ).forEach(child => {
                    revealObserver.observe(child);
                });
            });
        } else {
            createRevealObserver();
        }
    });

    mutationObserver.observe(document.body, {
        childList: true,
        subtree: true
    });
}

/* =========================================
   MOTION PREFERENCE CHANGES
========================================= */

function handleMotionChange() {
    if (prefersReducedMotion()) {
        document.querySelectorAll(
            "[data-animate], [data-reveal]"
        ).forEach(revealElement);

        resetAllMagnetic();

        parallaxElements.forEach(element => {
            element.style.removeProperty("--parallax-y");
        });

        if (animationFrame !== null) {
            cancelAnimationFrame(animationFrame);
            animationFrame = null;
        }
    } else {
        createRevealObserver();
        initializeParallax();
        initializeMagnetic();
    }
}

function handleHoverChange() {
    if (supportsHover() && !prefersReducedMotion()) {
        initializeMagnetic();
        initializeParallax();
    } else {
        resetAllMagnetic();

        parallaxElements.forEach(element => {
            element.style.removeProperty("--parallax-y");
        });
    }
}

/* =========================================
   INITIALIZATION
========================================= */

export function initializeAnimations() {
    if (initialized) {
        destroyAnimations();
    }

    initializeStagger();
    createRevealObserver();
    initializeParallax();
    initializeMagnetic();

    observeDynamicContent();

    document.addEventListener(
        "pointermove",
        handleMagneticMove,
        { passive: true }
    );

    document.addEventListener(
        "pointerout",
        handleMagneticLeave
    );

    window.addEventListener(
        "scroll",
        handleWindowScroll,
        { passive: true }
    );

    window.addEventListener(
        "resize",
        handleWindowScroll,
        { passive: true }
    );

    motionMediaQuery = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    hoverMediaQuery = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    );

    motionHandler = handleMotionChange;
    hoverHandler = handleHoverChange;

    motionMediaQuery.addEventListener?.(
        "change",
        motionHandler
    );

    hoverMediaQuery.addEventListener?.(
        "change",
        hoverHandler
    );

    initialized = true;
}

/* =========================================
   REFRESH
========================================= */

export function refreshAnimations() {
    if (!initialized) return;

    initializeStagger();
    createRevealObserver();
    initializeParallax();
    initializeMagnetic();
}

/* =========================================
   CLEANUP
========================================= */

export function destroyAnimations() {
    revealObserver?.disconnect();
    mutationObserver?.disconnect();

    revealObserver = null;
    mutationObserver = null;

    document.removeEventListener(
        "pointermove",
        handleMagneticMove
    );

    document.removeEventListener(
        "pointerout",
        handleMagneticLeave
    );

    window.removeEventListener(
        "scroll",
        handleWindowScroll
    );

    window.removeEventListener(
        "resize",
        handleWindowScroll
    );

    motionMediaQuery?.removeEventListener?.(
        "change",
        motionHandler
    );

    hoverMediaQuery?.removeEventListener?.(
        "change",
        hoverHandler
    );

    if (animationFrame !== null) {
        cancelAnimationFrame(animationFrame);
        animationFrame = null;
    }

    resetAllMagnetic();

    parallaxElements.forEach(element => {
        element.style.removeProperty("--parallax-y");
    });

    parallaxElements = [];
    magneticElements = [];

    motionMediaQuery = null;
    hoverMediaQuery = null;

    motionHandler = null;
    hoverHandler = null;

    initialized = false;
}