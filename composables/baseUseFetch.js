/**
 * Enhanced API handler for clean and consistent API calls
 * @param {string} endpoint - API endpoint (e.g., 'auth/login', 'users/profile')
 * @param {string} method - HTTP method (GET, POST, PUT, DELETE, PATCH)
 * @param {object|null} payload - Request payload for non-GET requests
 * @param {object} options - Additional options for the request
 * @returns {Promise<object>} Standardized API response
 */
export default async function useApiHandler(
    endpoint,
    method = "GET",
    payload = null,
    options = {
        payloadType: "json",
        timeout: 10000,
        retries: 0,
    }
) {
    const runtimeConfig = useRuntimeConfig();
    const nuxtApp = useNuxtApp();

    // Build full API URL
    const baseUrl = runtimeConfig.public.apiBaseUrl;

    // Force correct base URL if needed
    const correctBaseUrl = "https://olayan.fudex-tech.net/api/v1";
    const finalBaseUrl = baseUrl || correctBaseUrl;
    const fullUrl = `${finalBaseUrl}/${endpoint}`;

    // Debug logging
    console.log("🔧 API Configuration Debug:");
    console.log("Runtime Base URL:", baseUrl);
    console.log("Correct Base URL:", correctBaseUrl);
    console.log("Final Base URL:", finalBaseUrl);
    console.log("Endpoint:", endpoint);
    console.log("Full URL:", fullUrl);

    // Default headers
    const headers = {
        Accept: "application/json",
        "Accept-Language": nuxtApp.$i18n?.locale?.value || "ar",
    };

    // Add authorization header if user is authenticated
    const userToken = useCookie("CrafterUserData");
    console.log(userToken.value);

    if (userToken.value) {
        headers["Authorization"] = `Bearer ${userToken.value}`;
    }

    // Prepare request body
    let body = undefined;
    if (payload && method !== "GET") {
        if (options.payloadType === "json") {
            headers["Content-Type"] = "application/json";
            // Filter out null, undefined, and empty string values
            const cleanPayload = Object.fromEntries(
                Object.entries(payload).filter(
                    ([_, value]) =>
                        value !== null && value !== undefined && value !== ""
                )
            );
            body = JSON.stringify(cleanPayload);
        } else if (options.payloadType === "formdata") {
            // Don't set Content-Type for FormData, let browser set it with boundary
            body = payload;
        } else if (options.payloadType === "urlencoded") {
            headers["Content-Type"] = "application/x-www-form-urlencoded";
            body = new URLSearchParams(payload).toString();
        }
    }

    // Request configuration
    const requestConfig = {
        method,
        headers,
        timeout: options.timeout,
        ...(body && { body }),
    };

    try {
        console.log(`🚀 API Request: ${method} ${fullUrl}`);

        const response = await $fetch(fullUrl, requestConfig);

        console.log(`✅ API Success: ${method} ${fullUrl}`, response);

        return {
            success: true,
            data: response,
            status: 200,
            message: response.message || "Request successful",
        };
    } catch (error) {
        console.error(`❌ API Error: ${method} ${fullUrl}`, error);

        // Handle different types of errors
        if (error.response) {
            // Server responded with error status
            const status = error.response.status || 500;
            const errorData = error.response._data || {};

            return {
                success: false,
                status,
                message: errorData.message || getErrorMessage(status),
                errors: errorData.errors || {},
                data: null,
            };
        } else if (error.name === "FetchError") {
            // Network or connection error
            return {
                success: false,
                status: 0,
                message: "Network error. Please check your connection.",
                errors: {},
                data: null,
            };
        } else {
            // Unexpected error
            return {
                success: false,
                status: 500,
                message: error.message || "An unexpected error occurred",
                errors: {},
                data: null,
            };
        }
    }
}

/**
 * Get user-friendly error message based on status code
 * @param {number} status - HTTP status code
 * @returns {string} Error message
 */
function getErrorMessage(status) {
    const errorMessages = {
        400: "Bad request. Please check your input.",
        401: "Unauthorized. Please login again.",
        403: "Forbidden. You don't have permission to access this resource.",
        404: "Resource not found.",
        422: "Validation error. Please check your input.",
        429: "Too many requests. Please try again later.",
        500: "Internal server error. Please try again later.",
        502: "Bad gateway. Please try again later.",
        503: "Service unavailable. Please try again later.",
    };

    return errorMessages[status] || "An error occurred. Please try again.";
}
