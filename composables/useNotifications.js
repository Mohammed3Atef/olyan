import { ref } from "vue";

// Global notification counter state
const unreadCount = ref(0);
const isInitialized = ref(false);

export const useNotifications = () => {
    // Update unread count
    const updateUnreadCount = (count) => {
        unreadCount.value = count;
    };

    // Increment unread count (for new notifications)
    const incrementUnreadCount = () => {
        unreadCount.value += 1;
    };

    // Decrement unread count (when notification is marked as read)
    const decrementUnreadCount = () => {
        if (unreadCount.value > 0) {
            unreadCount.value -= 1;
        }
    };

    // Reset unread count
    const resetUnreadCount = () => {
        unreadCount.value = 0;
    };

    // Mark as initialized
    const markAsInitialized = () => {
        isInitialized.value = true;
    };

    return {
        unreadCount: readonly(unreadCount),
        isInitialized: readonly(isInitialized),
        updateUnreadCount,
        incrementUnreadCount,
        decrementUnreadCount,
        resetUnreadCount,
        markAsInitialized,
    };
};
