<template>
  <div>
    <Toast />
    <!-- Language Splash Screen -->
    <LanguageSplash
      :is-visible="showSplash"
      :current-lang="locale"
      @complete="completeLangSwitch"
    />

    <nav
      class="bg-theme-white shadow-sm border-b border-gray-100 sticky top-0 z-50 py-6"
    >
      <div class="container mx-auto px-4">
        <div class="flex items-center justify-between h-16">
          <!-- Logo -->
          <NuxtLink :to="localePath('/')" class="flex items-center">
            <img src="/imgs/logo.svg" alt="Olyan Logo" />
          </NuxtLink>

          <!-- Desktop Menu -->
          <div class="hidden md:flex items-center">
            <NuxtLink
              :to="localePath('/')"
              class="mx-4 text-gray-700 hover:text-theme-primary font-medium transition-colors duration-200 relative group"
            >
              {{ t("home") }}

              <span
                class="absolute -bottom-1 left-0 w-0 h-0.5 bg-theme-primary transition-all duration-200 group-hover:w-full"
              ></span>
            </NuxtLink>

            <NuxtLink
              :to="localePath('/investments')"
              class="mx-4 text-gray-700 hover:text-theme-primary font-medium transition-colors duration-200 relative group"
            >
              {{ t("investment_opportunities") }}

              <span
                class="absolute -bottom-1 left-0 w-0 h-0.5 bg-theme-primary transition-all duration-200 group-hover:w-full"
              ></span>
            </NuxtLink>
            <!-- <NuxtLink
              :to="localePath('/advertisements')"
              class="mx-4 text-gray-700 hover:text-theme-primary font-medium transition-colors duration-200 relative group"
            >
              {{ t("navbar.advertisements") }}

              <span
                class="absolute -bottom-1 left-0 w-0 h-0.5 bg-theme-primary transition-all duration-200 group-hover:w-full"
              ></span>
            </NuxtLink> -->
            <NuxtLink
              :to="localePath('/about-us')"
              class="mx-4 text-gray-700 hover:text-theme-primary font-medium transition-colors duration-200 relative group"
            >
              {{ t("who_are_we") }}

              <span
                class="absolute -bottom-1 left-0 w-0 h-0.5 bg-theme-primary transition-all duration-200 group-hover:w-full"
              ></span>
            </NuxtLink>

            <NuxtLink
              :to="localePath('/contact-us')"
              class="mx-4 text-gray-700 hover:text-theme-primary font-medium transition-colors duration-200 relative group"
            >
              {{ t("contact_us") }}
              <span
                class="absolute -bottom-1 left-0 w-0 h-0.5 bg-theme-primary transition-all duration-200 group-hover:w-full"
              ></span>
            </NuxtLink>
          </div>

          <!-- Right Side Actions -->
          <div class="flex items-center space-x-4">
            <!-- Authentication Section -->
            <div v-if="!userIsLoggedIn">
              <NuxtLink
                :to="localePath('/auth/login')"
                class="font-medium flex items-center space-x-3 w-full text-left"
              >
                <img src="/imgs/profile.png" alt="Olyan profile" />

                {{ t("login") }}
              </NuxtLink>
            </div>

            <!-- Authenticated User Menu -->
            <div v-else class="flex items-center space-x-3 gap-4">
              <!-- Notifications -->
              <div class="relative">
                <NuxtLink
                  :to="localePath('/notifications')"
                  class="p-2 block rounded-lg hover:bg-gray-100 transition-colors duration-200 relative"
                >
                  <OverlayBadge
                    :value="unreadCount > 99 ? '99+' : unreadCount"
                    severity="danger"
                    class="inline-flex custom-small-badge"
                  >
                    <Icon
                      name="mdi:bell-outline"
                      class="w-6 h-6 text-gray-600"
                    />
                  </OverlayBadge>
                </NuxtLink>
              </div>

              <!-- User Dropdown -->
              <div class="relative" ref="dropdownRef">
                <button
                  @click="toggleDropdown"
                  class="flex items-center gap-3 p-2"
                >
                  <template v-if="avatarUrl">
                    <img
                      :src="avatarUrl"
                      alt="avatar"
                      class="w-7 h-7 rounded-full object-cover border"
                    />
                  </template>
                  <template v-else>
                    <div
                      class="w-5 h-5 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center"
                    >
                      <Icon name="mdi:account" class="w-7 h-7 text-white" />
                    </div>
                  </template>
                  <span class="text-sm font-medium text-gray-800 truncate">{{
                    displayName
                  }}</span>
                  <Icon
                    name="mdi:chevron-down"
                    :class="[
                      'w-4 h-4 text-gray-600 transition-transform duration-200',
                      isDropdownOpen ? 'rotate-180' : '',
                    ]"
                  />
                </button>

                <!-- Dropdown Menu -->
                <Transition
                  enter-active-class="transition duration-200 ease-out"
                  enter-from-class="transform scale-95 opacity-0"
                  enter-to-class="transform scale-100 opacity-100"
                  leave-active-class="transition duration-75 ease-in"
                  leave-from-class="transform scale-100 opacity-100"
                  leave-to-class="transform scale-95 opacity-0"
                >
                  <div
                    v-if="isDropdownOpen"
                    class="absolute right-0 mt-2 w-56 bg-white border border-gray-200 shadow-xl rounded-xl z-50 py-2"
                  >
                    <div class="py-1" v-if="!isInvestor">
                      <NuxtLink
                        @click="closeDropdown"
                        :to="localePath('/profile')"
                        class="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors duration-200"
                      >
                        <Icon
                          name="mdi:account-outline"
                          class="w-5 h-5 me-3 text-gray-600"
                        />
                        {{ t("my account") }}
                      </NuxtLink>
                    </div>
                    <div class="py-1" v-else>
                      <NuxtLink
                        @click="closeDropdown"
                        :to="localePath('/profile')"
                        class="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors duration-200"
                      >
                        <Icon
                          name="mdi:account-outline"
                          class="w-5 h-5 me-3 text-gray-600"
                        />
                        {{ t("my account") }}
                      </NuxtLink>
                    </div>

                    <div class="py-1 border-t border-gray-100">
                      <button
                        @click="handleLogout"
                        class="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors duration-200"
                      >
                        <Icon name="mdi:logout" class="w-5 h-5 me-3" />
                        {{ t("log out") }}
                      </button>
                    </div>
                  </div>
                </Transition>
              </div>

              <!-- Login Button (hidden when logged in) -->
            </div>

            <!-- Mobile Menu Button -->
            <button
              @click="isDrawerOpen = true"
              class="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
            >
              <Icon name="mdi:menu" class="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>
      </div>

      <!-- Mobile Drawer -->
      <!-- eslint-disable -->
      <Drawer v-model:visible="isDrawerOpen" position="left" class="w-80">
        <div class="p-6">
          <!-- Mobile Logo -->
          <div class="flex items-center space-x-3 mb-8">
            <NuxtLink :to="localePath('/')" class="flex items-center">
            <img src="/imgs/logo.svg" alt="Olyan Logo" />
          </NuxtLink>
          </div>

          <!-- Mobile Menu Items -->
          <div class="space-y-4">
            <NuxtLink
              :to="localePath('/')"
              @click="isDrawerOpen = false"
              class="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors duration-200"
            >
              <!-- <Icon name="mdi:home-outline" class="w-5 h-5 text-gray-600" /> -->
              <span class="text-gray-700 font-medium">{{ t("home") }}</span>
            </NuxtLink>
            <NuxtLink
              :to="localePath('/investments')"
              @click="isDrawerOpen = false"
              class="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors duration-200"
            >
              <!-- <Icon name="mdi:chart-line" class="w-5 h-5 text-gray-600" /> -->
              <span class="text-gray-700 font-medium">{{
                t("investment_opportunities")
              }}</span>
            </NuxtLink>
            <NuxtLink
              :to="localePath('/about-us')"
              @click="isDrawerOpen = false"
              class="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors duration-200"
            >
              <!-- <Icon
                name="mdi:information-outline"
                class="w-5 h-5 text-gray-600"
              /> -->
              <span class="text-gray-700 font-medium">{{
                t("who_are_we")
              }}</span>
            </NuxtLink>
            <NuxtLink
              :to="localePath('/contact-us')"
              @click="isDrawerOpen = false"
              class="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors duration-200"
            >
              <!-- <Icon name="mdi:email-outline" class="w-5 h-5 text-gray-600" /> -->
              <span class="text-gray-700 font-medium">{{
                t("contact_us")
              }}</span>
            </NuxtLink>
          </div>

          <!-- Mobile Auth Section -->
          <div class="mt-8 pt-6 border-t border-gray-200">
            <div v-if="!userIsLoggedIn">
              <NuxtLink
                :to="localePath('/auth/login')"
                @click="isDrawerOpen = false"
                class="block w-full bg-theme-primary text-white px-6 py-3 rounded-lg font-medium text-center transition-all duration-200"
              >
                {{ t("login") }}
              </NuxtLink>
            </div>
            <div v-else class="gap-3">
              <!-- Mobile Notifications -->
              <!-- <NuxtLink
                :to="localePath('/notifications')"
                @click="isDrawerOpen = false"
                class="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors duration-200 relative"
              >
                <Icon name="mdi:bell-outline" class="w-5 h-5 text-gray-600" />
                <span class="text-gray-700 font-medium">{{
                  t("notifications")
                }}</span>
                <span
                  v-if="unreadCount > 0"
                  class="me-auto bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium"
                >
                  {{ unreadCount > 99 ? "99+" : unreadCount }}
                </span>
              </NuxtLink> -->

              <!-- <div class="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <template v-if="avatarUrl">
                  <img
                    :src="avatarUrl"
                    alt="avatar"
                    class="w-10 h-10 rounded-full object-cover mx-3"
                  />
                </template>
                <template v-else>
                  <div
                    class="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center"
                  >
                    <Icon name="mdi:account" class="w-5 h-5 text-white" />
                  </div>
                </template>
                <div>
                  <p class="text-sm font-medium text-gray-900">
                    {{ displayName }}
                  </p>
                  <p class="text-xs text-gray-500">
                    {{ authedUserData?.email || "" }}
                  </p>
                </div>
              </div> -->
            </div>
          </div>
        </div>
      </Drawer>
    </nav>
  </div>
</template>

<script setup>
const isDrawerOpen = ref(false);

import { ref, computed, onMounted, onUnmounted, watch } from "vue";
import { useI18n } from "vue-i18n";
import { useLocalePath } from "#i18n";
import { useRoute, useRouter } from "vue-router";
import Toast from "primevue/toast";
const authStore = useUserAuth(); // Initialize Pinia store
const authedUserData = computed(() => authStore.authedUserData);
const userIsLoggedIn = computed(() => authStore.userIsLoggedIn);
const localePath = useLocalePath();
const { t, locale } = useI18n();
const route = useRoute();
const router = useRouter();
const toast = useToast();

// Prefer localized name if available
const displayName = computed(() => {
  const user = authedUserData.value || {};
  if (!user) return t("my account");
  if (locale.value === "ar" && user.name_ar) return user.name_ar;
  if (locale.value === "en" && user.name_en) return user.name_en;
  return user.name || t("my account");
});

// Support both `avatar` and `image` keys
const avatarUrl = computed(() => {
  const user = authedUserData.value || {};
  return user.avatar || user.image || "";
});

// Notification functionality
const { useNotifications } = await import("~/composables/useNotifications.js");
const {
  unreadCount,
  updateUnreadCount,
  incrementUnreadCount,
  resetUnreadCount,
} = useNotifications();

// API Handler
const useApiHandler = (await import("~/composables/baseUseFetch.js")).default;

// Firebase notification handling
const { useFirebase } = await import("~/composables/useFirebase.js");
const { initializeFirebase } = useFirebase();

// Fetch unread notification count
const fetchUnreadCount = async () => {
  if (!userIsLoggedIn.value) {
    resetUnreadCount();
    return;
  }

  try {
    const response = await useApiHandler("unread-count", "GET");
    if (response.success) {
      updateUnreadCount(response.data.count || 0);
    }
  } catch (error) {
    console.error("Error fetching unread count:", error);
    resetUnreadCount();
  }
};

// Handle real-time FCM notifications
const handleFCMNotification = (event) => {
  const payload = event.detail;
  console.log("Real-time notification received:", payload);

  // Increment unread count when new notification arrives
  incrementUnreadCount();

  // Show toast notification
  if (payload.data) {
    toast.add({
      severity: "info",
      summary: payload.data.title || t("navbar.newNotification"),
      detail: payload.data.body || t("navbar.youHaveNewNotification"),
      life: 5000,
    });
  }
};

// Initialize notifications (no polling - real-time only)
const initializeNotifications = () => {
  if (userIsLoggedIn.value) {
    fetchUnreadCount();
  }
};

// Debug function to test notifications (remove in production)
if (process.client && process.dev) {
  window.testNotification = () => {
    window.dispatchEvent(
      new CustomEvent("fcm-notification", {
        detail: {
          notification: {
            title: "Test Notification",
            body: "This is a test notification",
          },
        },
      })
    );
  };
}

// Close dropdown on outside click
const dropdownRef = ref(null);
const handleClickOutside = (event) => {
  if (!isDropdownOpen.value) return;
  const el = dropdownRef.value;
  if (el && !el.contains(event.target)) {
    isDropdownOpen.value = false;
  }
};
if (import.meta.client) {
  onMounted(async () => {
    document.addEventListener("click", handleClickOutside);

    // Initialize Firebase and setup FCM listeners (only if supported)
    try {
      if ("serviceWorker" in navigator && "PushManager" in window) {
        await initializeFirebase();
        // Listen for FCM notifications
        window.addEventListener("fcm-notification", handleFCMNotification);
      }
    } catch (error) {
      console.warn("Firebase initialization failed:", error);
    }

    // Initialize notifications when component mounts
    initializeNotifications();
  });
  onBeforeUnmount(() => {
    document.removeEventListener("click", handleClickOutside);

    // Remove FCM notification listener
    window.removeEventListener("fcm-notification", handleFCMNotification);
  });
}

// Watch for login state changes
watch(userIsLoggedIn, async (isLoggedIn) => {
  if (isLoggedIn) {
    // Initialize Firebase when user logs in (only if supported)
    try {
      if ("serviceWorker" in navigator && "PushManager" in window) {
        await initializeFirebase();
      }
    } catch (error) {
      console.warn("Firebase initialization failed on login:", error);
    }
    initializeNotifications();
  } else {
    resetUnreadCount();
  }
});

// userIsLoggedIn and authedUserData are reactive from the store; no manual cookie checks needed

const showSplash = ref(false);
let pendingLangSwitch = null;
const handleLangToggle = () => {
  const newLang = locale.value === "ar" ? "en" : "ar";

  // Store the pending language switch
  pendingLangSwitch = {
    newLang,
    newPath: `/${newLang}${route.fullPath.replace(/^\/(ar|en)/, "")}`,
  };

  // Show splash screen
  showSplash.value = true;
};

const completeLangSwitch = () => {
  if (pendingLangSwitch) {
    // Apply DOM changes
    document.documentElement.setAttribute(
      "dir",
      pendingLangSwitch.newLang === "ar" ? "rtl" : "ltr"
    );
    document.documentElement.setAttribute("lang", pendingLangSwitch.newLang);

    // Navigate to new URL
    window.location.href = pendingLangSwitch.newPath;
  }

  // Hide splash screen
  showSplash.value = false;
  pendingLangSwitch = null;
};

const toggleLang = handleLangToggle;

const scrollToContact = () => {
  if (route.path === "/") {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  } else {
    router.push(localePath("/")).then(() => {
      setTimeout(() => {
        document
          .getElementById("contact")
          ?.scrollIntoView({ behavior: "smooth" });
      }, 500);
    });
  }
};

const handleLogout = async () => {
  try {
    // Close dropdown first
    closeDropdown();
    isDrawerOpen.value = false;

    await baseUseFetch("logout", "POST"); // Assuming this is your logout API call
    await authStore.deleteAuthedUserData(); // Clear store and cookies

    // Update login state
    userIsLoggedIn.value = false;

    // Show success toast
    toast.add({
      severity: "success",
      summary: t("common.success"),
      detail: t("logout_success_message"),
      life: 3000,
    });

    // Wait a moment for toast to show, then redirect
    setTimeout(async () => {
      await router.push(localePath("/"));
      // Force reload to ensure clean state
      window.location.reload();
    }, 1500);
  } catch (error) {
    console.error("Logout Error:", error);
    // Show error toast
    toast.add({
      severity: "error",
      summary: t("common.error"),
      detail: t("logout_error_message"),
      life: 3000,
    });
  }
};
const isDropdownOpen = ref(false); // Toggle state

const toggleDropdown = () => {
  isDropdownOpen.value = !isDropdownOpen.value;
};
// Close menu when clicking a link
const closeDropdown = () => {
  isDropdownOpen.value = false;
};

// User type helpers
const userType = computed(() => {
  const user = authedUserData.value || {};
  return (user.type || user.user_type || "").toString();
});
const isInvestor = computed(() => userType.value.toUpperCase() === "INVESTOR");
</script>

<style scoped>
/* Custom hover effects */
.group:hover .group-hover\:w-full {
  width: 100%;
}

/* Smooth transitions */
.transition-all {
  transition-property: all;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 200ms;
}

/* Dropdown animations */
.rotate-180 {
  transform: rotate(180deg);
}

/* Mobile menu improvements */
@media (max-width: 768px) {
  .container {
    padding-left: 1rem;
    padding-right: 1rem;
  }
}

/* Backdrop blur for modern browsers */
@supports (backdrop-filter: blur(10px)) {
  .backdrop-blur {
    backdrop-filter: blur(10px);
  }
}
</style>

<style>
.custom-small-badge .p-badge {
  font-size: 0.75rem !important;
  height: 1.2rem !important;
  min-width: 1.2rem !important;
}
</style>
