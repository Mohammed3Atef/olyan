export default {
    // important: true,

    darkMode: "selector",

    content: [
        "./components/**/*.{js,vue,ts}",
        "./layouts/**/*.vue",
        "./pages/**/*.vue",
        "./plugins/**/*.{js,ts}",
        "./app.vue",
        "./error.vue",
        "presets/**/*.{js,vue,ts}",
    ],
    theme: {
        // fontFamily: {
        //     "main-ff": "Tajawal",
        //     "sec-ff": "Poppins",
        // },
        extend: {
            colors: {
                // Color Scheme
                primary: {
                    50: "var(--primary-50)",
                    100: "var(--primary-100)",
                    200: "var(--primary-200)",
                    300: "var(--primary-300)",
                    400: "var(--primary-400)",
                    500: "var(--primary-500)", // Main Color
                    600: "var(--primary-600)",
                    700: "var(--primary-700)",
                    800: "var(--primary-800)",
                    900: "var(--primary-900)",
                    950: "var(--primary-950)",
                },
                surface: {
                    50: "var(--surface-50)",
                    100: "var(--surface-100)",
                    200: "var(--surface-200)",
                    300: "var(--surface-300)",
                    400: "var(--surface-400)",
                    500: "var(--surface-500)", // Main Color
                    600: "var(--surface-600)",
                    700: "var(--surface-700)",
                    800: "var(--surface-800)",
                    900: "var(--surface-900)",
                    950: "var(--surface-950)",
                },
                mainTextClr: "var(--mainTextClr)",
                secTextClr: "var(--secTextClr)",
                // Custom Theme Colors
                theme: {
                    primary: "var(--theme-primary)",    // #F1922F Orange
                    secondary: "var(--theme-secondary)", // #2D4F97 Blue  
                    white: "var(--theme-white)",        // #FEFEFE White
                },
            },
            backgroundSize: {
                "100%": "100%",
            },
            boxShadow: {
                card: "0 0px 56px 0 rgba(6, 28, 61, 0.08)",
            },
            fontFamily: {
                english: "Poppins, sans-serif",
                arabic: "Tajawal, sans-serif",
            },
        },
        container: {
            center: true,
        },
    },
    plugins: [],
};
