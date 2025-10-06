<script setup>
// I18n Localization Function
const { t } = useI18n();
import "@/assets/css/style.css";
useHead({
    titleTemplate: (titleChunk) => {
        return titleChunk ? `${t("APP_NAME")} - ${titleChunk}` : t("APP_NAME");
    },
});
</script>

<template>
    <NuxtLayout>
        <NuxtPage  />
    </NuxtLayout>
</template>
