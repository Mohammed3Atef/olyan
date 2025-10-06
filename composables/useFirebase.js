import { ref, onMounted, onUnmounted } from "vue";

export const useFirebase = () => {
    const fcmToken = ref(null);
    const isTokenReady = ref(false);
    const notificationPermission = ref("default");

    // Register service worker
    const registerServiceWorker = async () => {
        if (
            !process.client ||
            !("serviceWorker" in navigator) ||
            !("PushManager" in window)
        ) {
            console.warn(
                "Browser does not support service workers or push notifications"
            );
            return false;
        }

        try {
            const registration = await navigator.serviceWorker.register(
                "/firebase-messaging-sw.js"
            );
            console.log("Service worker registered:", registration);
            return registration;
        } catch (error) {
            console.error("Service worker registration failed:", error);
            return false;
        }
    };

    // Get FCM token
    const getFCMToken = async () => {
        if (!process.client) return null;

        // Check if we're on HTTPS (required for push notifications)
        if (
            location.protocol !== "https:" &&
            location.hostname !== "localhost"
        ) {
            console.warn("Push notifications require HTTPS");
            return null;
        }

        // Check if browser supports required APIs
        if (!("serviceWorker" in navigator) || !("PushManager" in window)) {
            console.warn("Browser does not support push notifications");
            return null;
        }

        try {
            // Register service worker first
            await registerServiceWorker();

            const { getMessaging, getToken } = await import(
                "firebase/messaging"
            );
            const messaging = getMessaging();

            // Request notification permission
            const permission = await Notification.requestPermission();
            notificationPermission.value = permission;

            if (permission === "granted") {
                const runtimeConfig = useRuntimeConfig();
                const token = await getToken(messaging, {
                    vapidKey: runtimeConfig.public.firebaseVapidKey, // You'll need to generate this from Firebase Console
                });

                if (token) {
                    fcmToken.value = token;
                    isTokenReady.value = true;
                    return token;
                }
            }
        } catch (error) {
            console.error("Error getting FCM token:", error);
        }

        return null;
    };

    // Setup FCM message listener
    const setupFCMListener = () => {
        if (!process.client) return;

        // Listen for FCM messages
        const handleFCMMessage = (payload) => {
            console.log("FCM message received:", payload);

            // Emit global event for components to listen
            if (process.client) {
                window.dispatchEvent(
                    new CustomEvent("fcm-notification", {
                        detail: payload,
                    })
                );
            }
        };

        // Get messaging and setup listener
        import("firebase/messaging").then(({ getMessaging, onMessage }) => {
            const messaging = getMessaging();

            onMessage(messaging, (payload) => {
                // Show notification if in foreground
                if (payload.notification) {
                    const notification = new Notification(
                        payload.notification.title,
                        {
                            body: payload.notification.body,
                            icon: payload.notification.icon || "/imgs/logo.svg",
                            badge: "/imgs/logo.svg",
                        }
                    );

                    // Handle notification click
                    notification.onclick = () => {
                        window.focus();
                        notification.close();

                        // Navigate to notifications page or handle click
                        if (window.$nuxt && window.$nuxt.$router) {
                            window.$nuxt.$router.push("/notifications");
                        }
                    };
                }

                handleFCMMessage(payload);
            });
        });
    };

    // Initialize Firebase
    const initializeFirebase = async () => {
        if (!process.client) return;

        try {
            // Get FCM token
            const token = await getFCMToken();

            if (token) {
                // Setup message listener
                setupFCMListener();
            }
        } catch (error) {
            console.error("Error initializing Firebase:", error);
        }
    };

    return {
        fcmToken,
        isTokenReady,
        notificationPermission,
        registerServiceWorker,
        getFCMToken,
        setupFCMListener,
        initializeFirebase,
    };
};
