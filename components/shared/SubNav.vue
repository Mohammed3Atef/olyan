<template>
  <div class="bg-theme-secondary text-theme-white">
    <!-- Language Splash Screen -->
    <LanguageSplash
      :is-visible="showSplash"
      :current-lang="locale"
      @complete="completeLangSwitch"
    />

    <div class="container mx-auto px-4">
      <div class="flex items-center justify-between text-sm py-4">
        <!-- Right Side - Contact Info & Links -->
        <div class="flex items-center space-x-10">
          <!-- Contact Info -->
          <div class="flex items-center space-x-2">
            <img src="/imgs/call.png" alt="Olyan call" class="mx-1" />
            <span dir="ltr">+966 5894 293 854</span>
          </div>
          <!-- Quick Links -->
          <div class="hidden md:flex items-center space-x-2">
            <img src="/imgs/location.png" alt="Olyan location" class="mx-1" />

            <span>{{ t("riyadh") }} - {{ t("saudi_arabia") }}</span>
          </div>
        </div>
        <!-- Left Side - Language Selector -->
        <div class="flex items-center space-x-4">
          <div class="flex items-center space-x-2">
            <button
              @click="handleLangToggle"
              :disabled="showSplash"
              class="flex items-center space-x-1 hover:text-theme-primary transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <img src="/imgs/global.png" alt="Olyan language" class="mx-1" />
              <span>{{ locale === "ar" ? "العربية" : "English" }}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useI18n } from "vue-i18n";
import { useLocalePath } from "#i18n";
import { useRoute } from "vue-router";

const { t, locale } = useI18n();
const localePath = useLocalePath();
const route = useRoute();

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

// Legacy function for backward compatibility
const toggleLang = handleLangToggle;
</script>

<style scoped>
/* Additional styles for better responsive design */
@media (max-width: 640px) {
  .container {
    padding-left: 1rem;
    padding-right: 1rem;
  }
}
</style>
