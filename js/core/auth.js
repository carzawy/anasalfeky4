
/* =========================================
   ANAS ALFEKY — AUTHENTICATION SYSTEM
   Supabase Authentication
========================================= */

import {
    getSupabase,
    isSupabaseConfigured
} from "./supabase.js";

/* =========================================
   AUTH STATE
========================================= */

let currentSession = null;
let currentUser = null;

let authInitialized = false;

/* =========================================
   AUTH ERROR HANDLER
========================================= */

function normalizeAuthError(error) {
    if (!error) {
        return "An unexpected authentication error occurred.";
    }

    const message = error.message || "";

    const knownErrors = [
        {
            match: "Invalid login credentials",
            result: "Incorrect email or password."
        },
        {
            match: "Email not confirmed",
            result: "Please confirm your email address before signing in."
        },
        {
            match: "User already registered",
            result: "An account with this email already exists."
        },
        {
            match: "Password should be at least",
            result: "Your password does not meet the minimum requirements."
        },
        {
            match: "Unable to validate email address",
            result: "Please enter a valid email address."
        }
    ];

    const matchedError = knownErrors.find(item =>
        message.toLowerCase().includes(item.match.toLowerCase())
    );

    return matchedError
        ? matchedError.result
        : message || "Authentication failed. Please try again.";
}

/* =========================================
   SESSION MANAGEMENT
========================================= */

export async function getSession() {
    const supabase = getSupabase();

    const { data, error } = await supabase.auth.getSession();

    if (error) {
        throw new Error(normalizeAuthError(error));
    }

    currentSession = data.session || null;
    currentUser = currentSession?.user || null;

    authInitialized = true;

    return currentSession;
}

export async function getCurrentUser() {
    const supabase = getSupabase();

    const { data, error } = await supabase.auth.getUser();

    if (error) {
        if (error.name === "AuthSessionMissingError") {
            currentUser = null;
            currentSession = null;
            return null;
        }

        throw new Error(normalizeAuthError(error));
    }

    currentUser = data.user || null;

    return currentUser;
}

export function getCachedUser() {
    return currentUser;
}

export function getCachedSession() {
    return currentSession;
}

export function isAuthenticated() {
    return Boolean(currentUser);
}

/* =========================================
   REGISTER
========================================= */

export async function signUp({
    email,
    password,
    fullName,
    options = {}
}) {
    const supabase = getSupabase();

    if (!email || !password || !fullName) {
        throw new Error(
            "Name, email and password are required."
        );
    }

    const normalizedEmail = email.trim().toLowerCase();
    const normalizedName = fullName.trim();

    if (!normalizedName) {
        throw new Error("Please enter your full name.");
    }

    const { data, error } = await supabase.auth.signUp({
        email: normalizedEmail,
        password,
        options: {
            data: {
                full_name: normalizedName
            },
            ...options
        }
    });

    if (error) {
        throw new Error(normalizeAuthError(error));
    }

    currentUser = data.user || null;
    currentSession = data.session || null;

    return {
        user: data.user,
        session: data.session,
        emailConfirmationRequired: !data.session
    };
}

/* =========================================
   SIGN IN
========================================= */

export async function signIn({
    email,
    password
}) {
    const supabase = getSupabase();

    if (!email || !password) {
        throw new Error(
            "Email and password are required."
        );
    }

    const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim().toLowerCase(),
        password
    });

    if (error) {
        throw new Error(normalizeAuthError(error));
    }

    currentUser = data.user || null;
    currentSession = data.session || null;

    return {
        user: data.user,
        session: data.session
    };
}

/* =========================================
   SIGN OUT
========================================= */

export async function signOut() {
    const supabase = getSupabase();

    const { error } = await supabase.auth.signOut();

    if (error) {
        throw new Error(normalizeAuthError(error));
    }

    currentUser = null;
    currentSession = null;

    return true;
}

/* =========================================
   PASSWORD RECOVERY
========================================= */

export async function resetPassword(email, redirectTo) {
    const supabase = getSupabase();

    if (!email) {
        throw new Error("Please enter your email address.");
    }

    const options = {};

    if (redirectTo) {
        options.redirectTo = redirectTo;
    }

    const { error } = await supabase.auth.resetPasswordForEmail(
        email.trim().toLowerCase(),
        options
    );

    if (error) {
        throw new Error(normalizeAuthError(error));
    }

    return true;
}

/* =========================================
   UPDATE PASSWORD
========================================= */

export async function updatePassword(newPassword) {
    const supabase = getSupabase();

    if (!newPassword || newPassword.length < 8) {
        throw new Error(
            "Password must contain at least 8 characters."
        );
    }

    const { data, error } = await supabase.auth.updateUser({
        password: newPassword
    });

    if (error) {
        throw new Error(normalizeAuthError(error));
    }

    currentUser = data.user || currentUser;

    return data.user;
}

/* =========================================
   AUTH STATE LISTENER
========================================= */

export function onAuthStateChange(callback) {
    if (typeof callback !== "function") {
        return () => {};
    }

    if (!isSupabaseConfigured) {
        return () => {};
    }

    const supabase = getSupabase();

    const {
        data: { subscription }
    } = supabase.auth.onAuthStateChange((event, session) => {
        currentSession = session || null;
        currentUser = session?.user || null;

        authInitialized = true;

        callback({
            event,
            session: currentSession,
            user: currentUser
        });
    });

    return () => {
        subscription.unsubscribe();
    };
}

/* =========================================
   AUTH INITIALIZATION
========================================= */

export async function initializeAuth() {
    if (!isSupabaseConfigured) {
        currentSession = null;
        currentUser = null;
        authInitialized = true;

        return {
            configured: false,
            authenticated: false,
            user: null,
            session: null
        };
    }

    const session = await getSession();

    return {
        configured: true,
        authenticated: Boolean(session),
        user: currentUser,
        session: currentSession
    };
}

/* =========================================
   AUTH STATUS
========================================= */

export function isAuthInitialized() {
    return authInitialized;
}

/* =========================================
   AUTH UTILITIES
========================================= */

export function requireAuth() {
    if (!isAuthenticated()) {
        window.location.href = "/admin/login.html";
        return false;
    }

    return true;
}