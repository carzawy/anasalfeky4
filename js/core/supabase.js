
/* =========================================
   ANAS ALFEKY — SUPABASE CLIENT
   Supabase JS SDK v2
========================================= */

import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

/* =========================================
   PROJECT CONFIGURATION
========================================= */

// Replace these values with your Supabase project credentials.

const SUPABASE_URL = "https://usihnkoyzaaoeyqbmaoa.supabase.co";

const SUPABASE_ANON_KEY = "sb_publishable_8b22RcIul6zlDjnMweNK0Q_p6Zke0nm";

/* =========================================
   CONFIGURATION VALIDATION
========================================= */

function isValidSupabaseUrl(url) {
    if (
        typeof url !== "string" ||
        !url.trim() ||
        url.includes("YOUR_SUPABASE")
    ) {
        return false;
    }

    try {
        const parsedUrl = new URL(url);

        return (
            parsedUrl.protocol === "https:" &&
            Boolean(parsedUrl.hostname)
        );
    } catch {
        return false;
    }
}

function isValidSupabaseKey(key) {
    return (
        typeof key === "string" &&
        key.trim().length > 0 &&
        !key.includes("YOUR_SUPABASE")
    );
}

export const isSupabaseConfigured =
    isValidSupabaseUrl(SUPABASE_URL) &&
    isValidSupabaseKey(SUPABASE_ANON_KEY);

/* =========================================
   CLIENT INITIALIZATION
========================================= */

let supabaseClient = null;

if (isSupabaseConfigured) {
    supabaseClient = createClient(
        SUPABASE_URL,
        SUPABASE_ANON_KEY,
        {
            auth: {
                persistSession: true,
                autoRefreshToken: true,
                detectSessionInUrl: true,
                flowType: "pkce"
            },

            global: {
                headers: {
                    "X-Client-Info": "anas-alfeky-portfolio"
                }
            }
        }
    );
} else {
    console.warn(
        "[Supabase] Connection is not configured. " +
        "Add your project URL and anon key in js/core/supabase.js."
    );
}

/* =========================================
   PUBLIC CLIENT
========================================= */

export const supabase = supabaseClient;

/* =========================================
   CONNECTION UTILITIES
========================================= */

export function getSupabase() {
    if (!supabaseClient) {
        throw new Error(
            "Supabase is not configured. " +
            "Check SUPABASE_URL and SUPABASE_ANON_KEY."
        );
    }

    return supabaseClient;
}

export function getSupabaseStatus() {
    return {
        configured: isSupabaseConfigured,
        connected: Boolean(supabaseClient)
    };
}

export function assertSupabaseConfigured() {
    if (!isSupabaseConfigured || !supabaseClient) {
        throw new Error(
            "Database connection is unavailable. " +
            "Please configure your Supabase project credentials."
        );
    }

    return true;
}