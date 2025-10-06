<script setup>

  import { ref, onMounted } from "vue";
  import { useI18n } from "vue-i18n";
  import { useRoute } from "vue-router";

  const { t, locale } = useI18n();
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
      // Apply DOM changes first
      document.documentElement.setAttribute(
        "dir",
        pendingLangSwitch.newLang === "ar" ? "rtl" : "ltr"
      );
      document.documentElement.setAttribute("lang", pendingLangSwitch.newLang);

      // Add a small delay to ensure DOM changes are applied
      setTimeout(() => {
        // Navigate to new URL
        window.location.href = pendingLangSwitch.newPath;
      }, 100);
    }

    // Hide splash screen after navigation starts
    setTimeout(() => {
      showSplash.value = false;
      pendingLangSwitch = null;
    }, 200);
  };

  // Clean up when component mounts
  onMounted(() => {
    // Remove any loading classes that might be left over
    document.body.classList.remove('loading');
  });



</script>

<template>
  <main>
    <Toast :pt="{
      root: {
        class: '!z-[9999]',
      },
      message: ({ props }) => ({
        class: [
          '!backdrop-blur-[10px] !rounded-md',
          {
            '!bg-blue-50/60 dark:!bg-blue-500/20':
              props.message.severity == 'info',
            '!bg-green-50/60 dark:!bg-green-500/20':
              props.message.severity == 'success',
            '!bg-orange-50/60 dark:!bg-orange-500/20':
              props.message.severity == 'warn',
            '!bg-red-50/60 dark:!bg-red-500/20':
              props.message.severity == 'error',
          },
        ],
      }),
      messageContent: {
        class: '!items-center',
      },
      messageIcon: {
        class: '!w-[1rem] !h-[1rem] mr-1',
      },
      summary: {
        class: '!text-sm',
      },
      detail: ({ props }) => ({
        class: [{ hidden: !props.message.detail }],
      }),
      closeButton: {
        class: '!size-4',
      },
      closeIcon: {
        class: '!size-3 mb-2',
      },
    }" />
    <div class="flex authLayout relative lg:pb-0 pb-20 sm:pt-0 pt-10" :key="$route.fullPath">
      <LanguageSplash :is-visible="showSplash" :current-lang="locale" @complete="completeLangSwitch" />
      <div
        :class="[
          'flex items-center absolute top-4 bg-theme-secondary text-theme-white p-2 rounded-full',
          locale === 'ar' ? 'sm:right-16 right-6 space-x-reverse space-x-4' : 'sm:left-16 left-6 space-x-4'
        ]">
        <div :class="[
          'flex items-center',
          locale === 'ar' ? 'space-x-reverse space-x-2' : 'space-x-2'
        ]">
          <button @click="handleLangToggle" :disabled="showSplash"
            :class="[
              'flex items-center hover:text-theme-primary transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed',
              locale === 'ar' ? 'space-x-reverse space-x-1' : 'space-x-1'
            ]">
            <img src="/imgs/global.png" alt="Olyan language" class="mx-1" />
            <span>{{ locale === "ar" ? t('auth.language.arabic') : t('auth.language.english') }}</span>
          </button>
        </div>
      </div>
      <div
        class="lg:items-center justify-between flex container mx-auto px-4 py-8 xl:gap-20 gap-8 lg:flex-row flex-col">
        <div class="lg:w-[34%]">
          <img src="/images/logo.png" alt="Olayan Logo" class="w-50 mb-4" />
          <p class=" text-[#626C80]">أكبر منـصة في الخلـيج لـتـقديم افـضل فـرص الإستثمار و الوكالات و الفرينشايز و
            التمويل و الإستحواذ و البيع</p>
        </div>

        <div class="grow lg:max-w-[60%]">
          <slot />
        </div>
      </div>

      <!-- <AuthIllustration /> -->
    </div>
  </main>
</template>

<style scoped>
  .authLayout {
    background-image: url('/images/auth-bg.png');
    background-repeat: no-repeat;
    background-size: cover;
    background-position: center;
    min-height: 100vh;
  }
</style>