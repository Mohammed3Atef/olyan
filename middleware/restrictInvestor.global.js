export default defineNuxtRouteMiddleware((to) => {
    try {
        const authStore = useUserAuth();
        const localePath = useLocalePath();

        const user = authStore?.authedUserData || {};
        const userType = (user.type || user.user_type || "").toString().toUpperCase();

        if (userType !== "INVESTOR") return;

        // Normalize path by stripping optional locale prefix (/ar or /en)
        const normalizedPath = to.path.replace(/^\/(ar|en)(?=\/|$)/, "");

        // Allow base profile page and specific inner routes, block others
        const isProfileRoot = normalizedPath === "/profile" || normalizedPath === "/profile/";
        const allowedInnerPaths = ["/profile/plans"]; // investor can access subscriptions
        const isAllowedInner = allowedInnerPaths.includes(normalizedPath);
        const isProfileInner = normalizedPath.startsWith("/profile/") && !isProfileRoot && !isAllowedInner;

        if (isProfileInner) {
            return navigateTo(localePath("/profile"));
        }
    } catch (e) {
        // Fail-open on any unexpected error
        return;
    }
});


