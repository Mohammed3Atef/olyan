<script setup>

const { t } = useI18n();

defineProps({
  message: {
    type: String,
  },
});
</script>

<template>
  <div class="flex flex-col items-center justify-center py-10 loading-spinner">
    <div class="logo-container">
      <img src="/media/imgs/flogo.svg" class="flogo" />
      <img src="/media/imgs/line.png" class="line" />
    </div>
    <!-- Loading Message -->
    <p class="mt-3 text-gray-600 text-sm fade-in">{{ t("APP_Loading") }}</p>

  </div>
</template>

<style scoped>
.loading-spinner {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  background: #fff;
  z-index:10000;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

/* Flogo Pulse Animation (Infinite) */
.flogo {
  animation: pulse 1.5s ease-in-out infinite;
  margin: 20px auto;
}

@keyframes pulse {
  0% {
    transform: scale(1);
    opacity: 1;
  }
  50% {
    transform: scale(1.1);
    opacity: 0.8;
  }
  100% {
    transform: scale(1);
    opacity: 1;
  }
}

/* Line Fade-Up Animation */
.line {
  opacity: 0;
  transform: translateY(20px);
  animation: fadeUp 1s ease-out 0.5s forwards;
}

@keyframes fadeUp {
  0% {
    opacity: 0;
    transform: translateY(20px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Fade-in text */
.fade-in {
  opacity: 0;
  animation: fadeInText 1.2s ease-in 1s forwards;
}

@keyframes fadeInText {
  0% {
    opacity: 0;
  }
  100% {
    opacity: 1;
  }
}
</style>
