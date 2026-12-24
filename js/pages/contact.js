
/* =========================================================
   ANAS ALFEKY — CONTACT PAGE
   Form Validation / Supabase / Language / UI
========================================================= */

import {
    initializeLanguage,
    getLanguage,
    onLanguageChange
} from "../core/language.js";

import {
    initializeTheme
} from "../core/theme.js";

import {
    isSupabaseConfigured,
    getSupabase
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
   CONFIGURATION
========================================================= */

const CONFIG = {
    table: "contact_messages",
    minimumMessageLength: 10,
    maximumMessageLength: 5000,
    maximumNameLength: 100,
    maximumEmailLength: 254
};


/* =========================================================
   TRANSLATIONS
========================================================= */

const TRANSLATIONS = {

    en: {

        "contact.heroEyebrow": "THE BEGINNING OF SOMETHING",
        "contact.heroTitle": "LET'S<br><span>CONNECT.</span>",
        "contact.heroDescription":
            "Every meaningful project starts with a conversation. Tell me what you're thinking about, and let's explore where it could lead.",

        "contact.heroMetaLeft": "OPEN THE CONVERSATION",
        "contact.heroMetaRight": "01 — CONTACT",

        "contact.mainEyebrow": "GET IN TOUCH",
        "contact.mainHeading": "Have something<br>worth building?",
        "contact.mainDescription":
            "Whether it's a project, a collaboration, or simply an interesting idea, I'd love to hear about it.",

        "contact.nameLabel": "YOUR NAME",
        "contact.namePlaceholder": "How should I call you?",

        "contact.emailLabel": "EMAIL ADDRESS",
        "contact.emailPlaceholder": "you@example.com",

        "contact.subjectLabel": "WHAT'S THIS ABOUT?",
        "contact.subjectPlaceholder": "Select a topic",
        "contact.subjectProject": "A new project",
        "contact.subjectCollaboration": "Collaboration",
        "contact.subjectOpportunity": "Professional opportunity",
        "contact.subjectOther": "Something else",

        "contact.messageLabel": "TELL ME MORE",
        "contact.messagePlaceholder": "A few words about your idea...",

        "contact.formNote":
            "Your information will only be used to respond to your message.",

        "contact.submitButton": "SEND MESSAGE",
        "contact.submitLoading": "SENDING MESSAGE...",

        "contact.infoLabel": "A NOTE",
        "contact.infoValue":
            "Good ideas deserve thoughtful conversations.",

        "contact.projectLabel": "PROJECTS & IDEAS",
        "contact.projectNote":
            "Share the context, the challenge, or even just the first thought. We can take it from there.",

        "contact.collaborationLabel": "COLLABORATION",
        "contact.collaborationNote":
            "Interested in working together? Tell me a little about what you have in mind.",

        "contact.success":
            "Your message has been sent successfully. Thank you for reaching out.",

        "contact.error":
            "Something went wrong while sending your message. Please try again.",

        "contact.notConfigured":
            "The contact service is not configured yet. Please try again later.",

        "contact.validation.name":
            "Please enter your name.",

        "contact.validation.nameLength":
            "Your name must contain at least 2 characters.",

        "contact.validation.email":
            "Please enter a valid email address.",

        "contact.validation.subject":
            "Please select a subject.",

        "contact.validation.message":
            "Please write a message.",

        "contact.validation.messageLength":
            "Your message must contain at least 10 characters.",

        "contact.validation.messageMaximum":
            "Your message is too long.",

        "contact.validation.nameMaximum":
            "Your name is too long.",

        "contact.validation.emailMaximum":
            "Your email address is too long."

    },


    ar: {

        "contact.heroEyebrow": "بداية لشيء جديد",
        "contact.heroTitle": "دعنا<br><span>نتواصل.</span>",
        "contact.heroDescription":
            "كل مشروع له قيمة يبدأ بمحادثة. شاركني فكرتك ودعنا نكتشف معاً إلى أين يمكن أن تصل.",

        "contact.heroMetaLeft": "ابدأ المحادثة",
        "contact.heroMetaRight": "01 — تواصل",

        "contact.mainEyebrow": "تواصل معي",
        "contact.mainHeading": "هل لديك فكرة<br>تستحق التنفيذ؟",
        "contact.mainDescription":
            "سواء كان مشروعاً جديداً أو تعاوناً أو مجرد فكرة مميزة، يسعدني أن أسمع منك.",

        "contact.nameLabel": "الاسم",
        "contact.namePlaceholder": "ما الاسم الذي أناديك به؟",

        "contact.emailLabel": "البريد الإلكتروني",
        "contact.emailPlaceholder": "you@example.com",

        "contact.subjectLabel": "ما موضوع رسالتك؟",
        "contact.subjectPlaceholder": "اختر موضوعاً",
        "contact.subjectProject": "مشروع جديد",
        "contact.subjectCollaboration": "تعاون مشترك",
        "contact.subjectOpportunity": "فرصة مهنية",
        "contact.subjectOther": "موضوع آخر",

        "contact.messageLabel": "أخبرني بالمزيد",
        "contact.messagePlaceholder": "اكتب بعض التفاصيل عن فكرتك...",

        "contact.formNote":
            "ستُستخدم بياناتك فقط للرد على رسالتك.",

        "contact.submitButton": "إرسال الرسالة",
        "contact.submitLoading": "جارٍ إرسال الرسالة...",

        "contact.infoLabel": "ملاحظة",
        "contact.infoValue":
            "الأفكار الجيدة تستحق محادثات تستحق الاهتمام.",

        "contact.projectLabel": "المشاريع والأفكار",
        "contact.projectNote":
            "شارك معي تفاصيل فكرتك أو التحدي الذي تواجهه أو حتى مجرد البداية. يمكننا البناء على ذلك معاً.",

        "contact.collaborationLabel": "التعاون",
        "contact.collaborationNote":
            "هل تفكر في التعاون والعمل معاً؟ أخبرني قليلاً عما يدور في ذهنك.",

        "contact.success":
            "تم إرسال رسالتك بنجاح. شكراً لتواصلك معي.",

        "contact.error":
            "حدث خطأ أثناء إرسال الرسالة. حاول مرة أخرى.",

        "contact.notConfigured":
            "خدمة التواصل لم يتم إعدادها بعد. يمكنك المحاولة لاحقاً.",

        "contact.validation.name":
            "من فضلك أدخل اسمك.",

        "contact.validation.nameLength":
            "يجب ألا يقل الاسم عن حرفين.",

        "contact.validation.email":
            "من فضلك أدخل بريداً إلكترونياً صحيحاً.",

        "contact.validation.subject":
            "من فضلك اختر موضوع الرسالة.",

        "contact.validation.message":
            "من فضلك اكتب رسالتك.",

        "contact.validation.messageLength":
            "يجب ألا تقل الرسالة عن 10 أحرف.",

        "contact.validation.messageMaximum":
            "الرسالة أطول من الحد المسموح به.",

        "contact.validation.nameMaximum":
            "الاسم أطول من الحد المسموح به.",

        "contact.validation.emailMaximum":
            "البريد الإلكتروني أطول من الحد المسموح به."

    }

};


/* =========================================================
   STATE
========================================================= */

let contactForm = null;
let submitButton = null;
let successElement = null;
let errorElement = null;

let isSubmitting = false;
let languageUnsubscribe = null;
let isInitialized = false;


/* =========================================================
   DOM HELPERS
========================================================= */

function getElement(selector, parent = document) {
    return parent.querySelector(selector);
}


function getElements(selector, parent = document) {
    return Array.from(parent.querySelectorAll(selector));
}


function getCurrentTranslations() {
    const language = getLanguage();

    return TRANSLATIONS[language] || TRANSLATIONS.en;
}


function translate(key) {
    const translations = getCurrentTranslations();

    return translations[key] || TRANSLATIONS.en[key] || key;
}


function setElementText(element, value) {
    if (!element) return;

    element.textContent = value;
}


/* =========================================================
   STATIC TRANSLATIONS
========================================================= */

function applyContactTranslations() {

    const translations = getCurrentTranslations();

    getElements("[data-i18n]").forEach(element => {

        const key = element.dataset.i18n;

        if (!key || !translations[key]) return;

        const isTitle =
            key === "contact.heroTitle" ||
            key === "contact.mainHeading";

        if (isTitle) {
            element.innerHTML = translations[key];
        } else {
            element.textContent = translations[key];
        }

    });


    getElements("[data-i18n-placeholder]").forEach(element => {

        const key = element.dataset.i18nPlaceholder;

        if (!key || !translations[key]) return;

        element.placeholder = translations[key];

    });


    updateSubmitButtonLanguage();

    updateDocumentDirection();

}


function updateDocumentDirection() {

    const language = getLanguage();
    const isArabic = language === "ar";

    document.documentElement.lang = language;
    document.documentElement.dir = isArabic ? "rtl" : "ltr";

}


/* =========================================================
   FORM ELEMENTS
========================================================= */

function cacheFormElements() {

    contactForm = getElement("#contact-form");
    submitButton = getElement("#contact-submit");

    successElement = getElement("#contact-success");
    errorElement = getElement("#contact-error");

}


function getFormValues() {

    const formData = new FormData(contactForm);

    return {

        name: String(formData.get("name") || "").trim(),

        email: String(formData.get("email") || "")
            .trim()
            .toLowerCase(),

        subject: String(formData.get("subject") || "").trim(),

        message: String(formData.get("message") || "").trim()

    };

}


/* =========================================================
   VALIDATION
========================================================= */

function isValidEmail(email) {

    const pattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    return pattern.test(email);

}


function clearFieldError(fieldName) {

    const field = getElement(
        `[name="${fieldName}"]`,
        contactForm
    );

    const wrapper = field?.closest(".contact-form__field");

    const error = getElement(
        `[data-error-for="${fieldName}"]`,
        contactForm
    );

    wrapper?.classList.remove("is-invalid");

    if (field) {
        field.removeAttribute("aria-invalid");
    }

    if (error) {
        error.textContent = "";
    }

}


function setFieldError(fieldName, message) {

    const field = getElement(
        `[name="${fieldName}"]`,
        contactForm
    );

    const wrapper = field?.closest(".contact-form__field");

    const error = getElement(
        `[data-error-for="${fieldName}"]`,
        contactForm
    );

    wrapper?.classList.add("is-invalid");

    if (field) {
        field.setAttribute("aria-invalid", "true");
    }

    if (error) {
        error.textContent = message;
    }

}


function clearAllFieldErrors() {

    [
        "name",
        "email",
        "subject",
        "message"
    ].forEach(clearFieldError);

}


function validateForm(values) {

    clearAllFieldErrors();

    const errors = {};

    if (!values.name) {

        errors.name = translate(
            "contact.validation.name"
        );

    } else if (values.name.length < 2) {

        errors.name = translate(
            "contact.validation.nameLength"
        );

    } else if (values.name.length > CONFIG.maximumNameLength) {

        errors.name = translate(
            "contact.validation.nameMaximum"
        );

    }


    if (!values.email || !isValidEmail(values.email)) {

        errors.email = translate(
            "contact.validation.email"
        );

    } else if (values.email.length > CONFIG.maximumEmailLength) {

        errors.email = translate(
            "contact.validation.emailMaximum"
        );

    }


    if (!values.subject) {

        errors.subject = translate(
            "contact.validation.subject"
        );

    }


    if (!values.message) {

        errors.message = translate(
            "contact.validation.message"
        );

    } else if (
        values.message.length < CONFIG.minimumMessageLength
    ) {

        errors.message = translate(
            "contact.validation.messageLength"
        );

    } else if (
        values.message.length > CONFIG.maximumMessageLength
    ) {

        errors.message = translate(
            "contact.validation.messageMaximum"
        );

    }


    Object.entries(errors).forEach(([field, message]) => {
        setFieldError(field, message);
    });


    if (Object.keys(errors).length > 0) {

        const firstInvalidField = getElement(
            ".contact-form__field.is-invalid input, " +
            ".contact-form__field.is-invalid select, " +
            ".contact-form__field.is-invalid textarea",
            contactForm
        );

        firstInvalidField?.focus();

        return false;

    }

    return true;

}


/* =========================================================
   FORM FEEDBACK
========================================================= */

function hideFeedback() {

    successElement?.classList.remove("is-visible");
    errorElement?.classList.remove("is-visible");

    setElementText(successElement, "");
    setElementText(errorElement, "");

}


function showSuccess(message) {

    hideFeedback();

    if (!successElement) return;

    successElement.textContent = message;
    successElement.classList.add("is-visible");

    successElement.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
    });

}


function showError(message) {

    hideFeedback();

    if (!errorElement) return;

    errorElement.textContent = message;
    errorElement.classList.add("is-visible");

    errorElement.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
    });

}


/* =========================================================
   SUBMIT BUTTON STATE
========================================================= */

function setSubmitLoading(loading) {

    if (!submitButton) return;

    isSubmitting = loading;

    submitButton.disabled = loading;

    submitButton.setAttribute(
        "aria-busy",
        String(loading)
    );

    const label = getElement(
        "[data-i18n='contact.submitButton']",
        submitButton
    );

    if (!label) return;

    if (loading) {

        label.textContent = translate(
            "contact.submitLoading"
        );

    } else {

        label.textContent = translate(
            "contact.submitButton"
        );

    }

}


function updateSubmitButtonLanguage() {

    if (!submitButton || isSubmitting) return;

    const label = getElement(
        "[data-i18n='contact.submitButton']",
        submitButton
    );

    if (!label) return;

    label.textContent = translate(
        "contact.submitButton"
    );

}


/* =========================================================
   SUPABASE SUBMISSION
========================================================= */

async function sendContactMessage(values) {

    if (!isSupabaseConfigured()) {

        throw new Error("SERVICE_NOT_CONFIGURED");

    }

    const supabase = getSupabase();

    if (!supabase) {

        throw new Error("SUPABASE_CLIENT_UNAVAILABLE");

    }

    const payload = {

        name: values.name,

        email: values.email,

        subject: values.subject,

        message: values.message

    };

    const { error } = await supabase
        .from(CONFIG.table)
        .insert(payload);

    if (error) {

        console.error(
            "[Contact] Supabase submission failed:",
            error
        );

        throw new Error("MESSAGE_SUBMISSION_FAILED");

    }

}


/* =========================================================
   FORM SUBMISSION
========================================================= */

async function handleFormSubmit(event) {

    event.preventDefault();

    if (isSubmitting) return;

    hideFeedback();

    const values = getFormValues();

    if (!validateForm(values)) return;


    setSubmitLoading(true);

    try {

        await sendContactMessage(values);

        contactForm.reset();

        clearAllFieldErrors();

        showSuccess(
            translate("contact.success")
        );

    } catch (error) {

        console.error(
            "[Contact] Submission error:",
            error
        );

        if (error.message === "SERVICE_NOT_CONFIGURED") {

            showError(
                translate("contact.notConfigured")
            );

        } else {

            showError(
                translate("contact.error")
            );

        }

    } finally {

        setSubmitLoading(false);

    }

}


/* =========================================================
   LIVE FIELD VALIDATION
========================================================= */

function initializeFieldValidation() {

    const fields = getElements(
        ".contact-form__input, " +
        ".contact-form__textarea, " +
        ".contact-form__select",
        contactForm
    );

    fields.forEach(field => {

        const handleFieldChange = () => {

            const fieldName = field.name;

            if (!fieldName) return;

            clearFieldError(fieldName);

            hideFeedback();

        };

        field.addEventListener(
            "input",
            handleFieldChange
        );

        field.addEventListener(
            "change",
            handleFieldChange
        );

    });

}


/* =========================================================
   BACK TO TOP
========================================================= */

function initializeBackToTop() {

    const button = getElement("#back-to-top");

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

    applyContactTranslations();

    clearAllFieldErrors();

    hideFeedback();

}


/* =========================================================
   INITIALIZATION
========================================================= */

export function initializeContactPage() {

    if (isInitialized) return;

    isInitialized = true;

    initializeLanguage();
    initializeTheme();

    cacheFormElements();

    initializeHeader();
    initializeFooter();

    initializeScroll();
    initializeCursor();

    initializePageTransitions();
    initializeAnimations();

    applyContactTranslations();

    initializeBackToTop();

    if (contactForm) {

        contactForm.addEventListener(
            "submit",
            handleFormSubmit
        );

        initializeFieldValidation();

    }

    languageUnsubscribe = onLanguageChange(
        handleLanguageChange
    );

    refreshAnimations();

}


/* =========================================================
   CLEANUP
========================================================= */

export function destroyContactPage() {

    if (!isInitialized) return;

    contactForm?.removeEventListener(
        "submit",
        handleFormSubmit
    );

    languageUnsubscribe?.();
    languageUnsubscribe = null;

    destroyHeader();
    destroyFooter();

    destroyScroll();
    destroyCursor();

    destroyPageTransitions();
    destroyAnimations();

    contactForm = null;
    submitButton = null;
    successElement = null;
    errorElement = null;

    isSubmitting = false;
    isInitialized = false;

}


/* =========================================================
   AUTO START
========================================================= */

initializeContactPage();