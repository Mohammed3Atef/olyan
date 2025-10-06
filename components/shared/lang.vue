<template>
  <div>
    <!-- Full Page Loader -->
    <div v-if="loading" class="loading-overlay">
      <div class="loader"></div>
    </div>

    <!-- Language Toggle Button -->
    <button class="btn flex items-center gap-1 p-2 text-white" @click="toggleLang">
      <img src="/media/imgs/lang.svg" alt="Language Icon" />
      {{ locale === "ar" ? "Eng" : "ع" }}
    </button>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useI18n } from "vue-i18n";
import { useLocalePath } from "#i18n";
import { useRoute, useRouter } from "vue-router";

const { locale } = useI18n();
const route = useRoute();
const router = useRouter();
const localePath = useLocalePath();
const loading = ref(false);

onMounted(() => {
  const userToken = useCookie("CrafterUserData");
  if (userToken.value) {
  }
});

const toggleLang = () => {
  loading.value = true; // Show loader before page reload
  const newLang = locale.value === "ar" ? "en" : "ar";
  document.documentElement.setAttribute("dir", newLang === "ar" ? "rtl" : "ltr");
  document.documentElement.setAttribute("lang", newLang);
  const newPath = `/${newLang}${route.fullPath.replace(/^\/(ar|en)/, "")}`;
  window.location.href = newPath;
};
</script>


<style scoped>

</style>
