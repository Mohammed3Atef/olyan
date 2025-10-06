import useApiHandler from "./baseUseFetch.js";

/**
 * Composable for handling contact requests API operations
 */
export const useContactRequests = () => {
    const loading = ref(false);
    const error = ref(null);

    /**
     * Fetch contact requests with optional status filter
     * @param {number|null} status - Status filter (0: pending, 1: accepted, 2: refused, null: all)
     * @returns {Promise<object>} API response with contact requests data
     */
    const fetchContactRequests = async (status = null) => {
        loading.value = true;
        error.value = null;

        try {
            let endpoint = "user/contact-requests";
            if (status !== null) {
                endpoint += `?status=${status}`;
            }

            const response = await useApiHandler(endpoint, "GET");

            if (!response.success) {
                error.value = response.message;
                return response;
            }

            return response;
        } catch (err) {
            error.value = "Failed to fetch contact requests";
            console.error("Error fetching contact requests:", err);
            return {
                success: false,
                message: "Failed to fetch contact requests",
                data: null,
            };
        } finally {
            loading.value = false;
        }
    };

    /**
     * Accept a contact request
     * @param {number} requestId - The ID of the contact request to accept
     * @returns {Promise<object>} API response
     */
    const acceptContactRequest = async (requestId) => {
        loading.value = true;
        error.value = null;

        try {
            const response = await useApiHandler(
                `user/contact-requests/${requestId}/accept`,
                "PATCH"
            );

            if (!response.success) {
                error.value = response.message;
            }

            return response;
        } catch (err) {
            error.value = "Failed to accept contact request";
            console.error("Error accepting contact request:", err);
            return {
                success: false,
                message: "Failed to accept contact request",
                data: null,
            };
        } finally {
            loading.value = false;
        }
    };

    /**
     * Refuse a contact request
     * @param {number} requestId - The ID of the contact request to refuse
     * @returns {Promise<object>} API response
     */
    const refuseContactRequest = async (requestId) => {
        loading.value = true;
        error.value = null;

        try {
            const response = await useApiHandler(
                `user/contact-requests/${requestId}/refuse`,
                "PATCH"
            );

            if (!response.success) {
                error.value = response.message;
            }

            return response;
        } catch (err) {
            error.value = "Failed to refuse contact request";
            console.error("Error refusing contact request:", err);
            return {
                success: false,
                message: "Failed to refuse contact request",
                data: null,
            };
        } finally {
            loading.value = false;
        }
    };

    /**
     * Map API status values to readable status strings
     * @param {number} statusValue - Status value from API (0, 1, 2)
     * @returns {string} Readable status string
     */
    const mapStatusValue = (statusValue) => {
        const statusMap = {
            0: "pending",
            1: "accepted",
            2: "rejected",
        };
        return statusMap[statusValue] || "pending";
    };

    /**
     * Get status value for API calls
     * @param {string} status - Status string (pending, accepted, rejected)
     * @returns {number} Status value for API
     */
    const getStatusValue = (status) => {
        const valueMap = {
            pending: 0,
            accepted: 1,
            rejected: 2,
        };
        return valueMap[status] ?? 0;
    };

    return {
        loading: readonly(loading),
        error: readonly(error),
        fetchContactRequests,
        acceptContactRequest,
        refuseContactRequest,
        mapStatusValue,
        getStatusValue,
    };
};
