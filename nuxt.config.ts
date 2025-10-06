// Import PrimeVue Theme Custom Preset
import themeCustomPreset from "./primeViewCustomPreset";

export default defineNuxtConfig({
    pages: true, // Enable file-based routing
    // ============ App Configurations ============ //
    app: {
        baseURL: "/",
        head: {
            charset: "utf-8",
            link: [],
        },
        pageTransition: { name: "fadeIn", mode: "out-in" }, // Animation Name From animations.pcss File
    },

    // Secret Variables
    runtimeConfig: {
        pusherAppSecret: process.env?.PUSHER_APP_SECRET,
        public: {
            apiBaseUrl: process.env?.API_BASE_URL,
            appBaseUrl: process.env?.APP_BASE_URL,
            pusherAppId: process.env?.PUSHER_APP_ID,
            pusherAppKey: process.env?.PUSHER_APP_KEY,
            pusherAppCluster: process.env?.PUSHER_APP_CLUSTER,
            firebaseApiKey: process.env?.FIREBASE_API_KEY,
            firebaseAuthDomain: process.env?.FIREBASE_AUTH_DOMAIN,
            firebaseProjectId: process.env?.FIREBASE_PROJECT_ID,
            firebaseStorageBucket: process.env?.FIREBASE_STORAGE_BUCKET,
            firebaseMessagingSenderId:
                process.env?.FIREBASE_MESSAGING_SENDER_ID,
            firebaseAppId: process.env?.FIREBASE_APP_ID,
            firebaseMeasurementId: process.env?.FIREBASE_MEASUREMENT_ID,
            firebaseVapidKey: process.env?.FIREBASE_VAPID_KEY,
        },
    },

    // ============ Project Css & Scripts Files ============ //
    css: ["@/assets/css/main.pcss", "@/assets/css/tailwind.pcss"],

    // ============ Plugins Files Registeration ============ //
    plugins: [
        "@/plugins/initializeAuthStore.js",
        "@/plugins/i18n.client.js",
        "@/plugins/pusher.client.js",
        "@/plugins/firebase.client.js",
    ],

    // ============ Modules Registeration ============ //
    modules: [
        "@nuxtjs/i18n",
        "@nuxtjs/google-fonts",
        "@primevue/nuxt-module",
        "@nuxt/image",
        "@nuxt/icon",
        "@vee-validate/nuxt",
        "@vueuse/nuxt",
        "@nuxtjs/tailwindcss",
        "@pinia/nuxt",
        "nuxt-aos",
        "nuxt-lodash",
        "nuxt3-date-fns",
    ],

    // ============ Modules Configurations ============ //
    i18n: {
        lazy: true,
        langDir: "locales",
        restructureDir: "",
        detectBrowserLanguage: false,
        locales: [
            {
                name: "English",
                code: "en",
                iso: "en-US",
                file: "en.json",
                dir: "ltr",
            },
            {
                name: "العربية",
                code: "ar",
                iso: "ar-EG",
                file: "ar.json",
                dir: "rtl",
            },
        ],
        strategy: "prefix",
        defaultLocale: "ar",
        compilation: {
            strictMessage: false,
        },
        vueI18n: "./i18n.config.ts",
    },
    /* Set Route Rules To Redirect To Default Locale Prefix If No Locale Prefix Is Exist */
    routeRules: {
        "/": { redirect: "/ar" },
        "/imgs/**": { headers: { "cache-control": "max-age=31536000" } },
        "/media/**": { headers: { "cache-control": "max-age=31536000" } },
    },
    googleFonts: {
        preload: true,
        families: {
            Tajawal: [300, 400, 500, 700, 800, 900],
            Poppins: [300, 400, 500, 600, 700, 800, 900],
        },
        display: "swap",
    },
    primevue: {
        options: {
            theme: {
                preset: themeCustomPreset,
                options: {
                    darkModeSelector: ".dark_mode",
                    cssLayer: false,
                },
            },
        },
    },

    image: {
        presets: {
            default: {
                modifiers: {
                    format: "webp",
                    fit: "cover",
                    quality: "60",
                },
            },
        },
    },
    icon: {
        serverBundle: "remote",
    },
    veeValidate: {
        autoImports: true,
    },

    aos: {
        disable: false, // accepts following values: 'phone', 'tablet', 'mobile', boolean, expression or function
        startEvent: "DOMContentLoaded", // name of the event dispatched on the document, that AOS should initialize on
        initClassName: "aos-init", // class applied after initialization
        animatedClassName: "aos-animate", // class applied on animation
        useClassNames: false, // if true, will add content of `data-aos` as classes on scroll
        disableMutationObserver: false, // disables automatic mutations' detections (advanced)
        debounceDelay: 50, // the delay on debounce used while resizing window (advanced)
        throttleDelay: 99, // the delay on throttle used while scrolling the page (advanced)

        // Settings that can be overridden on per-element basis, by `data-aos-*` attributes:
        offset: 120, // offset (in px) from the original trigger point
        delay: 0, // values from 0 to 3000, with step 50ms
        duration: 400, // values from 0 to 3000, with step 50ms
        easing: "linear", // default easing for AOS animations
        once: true, // whether animation should happen only once - while scrolling down
        mirror: false, // whether elements should animate out while scrolling past them
        anchorPlacement: "top-bottom", // defines which position of the element regarding to window should trigger the animation
    },
    lodash: {
        prefix: "_",
        prefixSkip: ["string"],
        upperAfterPrefix: false,
    },
    // ============ Postcss & Tailwind Configurations ============ //
    postcss: {
        plugins: {
            "postcss-nested": {},
        },
    },

    tailwindcss: {
        configPath: "@/tailwind.config.js",
        exposeConfig: false,
    },

    // ============ General Configurations ============ //
    devtools: { enabled: true },

    typescript: {
        shim: false,
    },

    components: {
        dirs: [
            {
                path: "~/components",
                pathPrefix: false,
            },
            {
                path: "~/components/shared",
                pathPrefix: false,
            },
            {
                path: "~/components/modules",
                pathPrefix: false,
            },
            {
                path: "~/components/reusables",
                pathPrefix: false,
            },
        ],
    },

    build: {
        transpile: ["vue-countup-v3"],
    },

    devServer: {
        host: "0.0.0.0", // Allow external connections
        port: 3000,
    },

    compatibilityDate: "2025-02-26",
});
