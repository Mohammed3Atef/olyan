<template>
  <ClientOnly>
    <div class="bg-[#F3F4F8]  relative py-5">
    <div 
      class="flex items-center whitespace-nowrap"
      :class="locale === 'ar' ? 'animate-scroll-rtl' : 'animate-scroll'"
    >
      <!-- Repeated content for seamless loop -->
      <div 
        v-for="i in 7" 
        :key="i"
        class="flex items-center px-6"
        :class="locale === 'ar' ? 'space-x-reverse space-x-8' : 'space-x-8'"
      >
        <!-- Logo with Text -->
        <div class="flex items-center"
             :class="locale === 'ar' ? 'space-x-reverse space-x-3' : 'space-x-3'">
          <NuxtImg 
            src="/imgs/sm-logo.png" 
            alt="Olyan Logo" 
            class="h-8 w-auto object-contain"
            loading="lazy"
            @error="handleImageError"
          />
          <span class="text-theme-secondary font-bold text-sm opacity-0">{{ t('APP_NAME') }}</span>
        </div>
        
        <!-- Main Ticker Text -->
        <span class="text-gray-700 text-sm font-medium">
          {{ t('ticker.message') }}
        </span>
        

      </div>
    </div>
    </div>
  </ClientOnly>
</template>

<script setup>
import { useI18n } from "vue-i18n";

const { t, locale } = useI18n();

const handleImageError = (event) => {
  console.warn('Logo image failed to load, trying fallback...');
  // Try fallback to SVG logo
  event.target.src = '/imgs/logo.svg';
  // If that fails too, hide the image
  event.target.onerror = () => {
    event.target.style.display = 'none';
  };
};
</script>

<style scoped>
/* LTR Animation (Left to Right) */
@keyframes scroll-ltr {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-100%);
  }
}

/* RTL Animation (Right to Left) */
@keyframes scroll-rtl {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(100%);
  }
}

/* Default LTR Animation */
.animate-scroll {
  animation: scroll-ltr 20s linear infinite;
  direction: ltr;
}

/* RTL Animation */
.animate-scroll-rtl {
  animation: scroll-rtl 20s linear infinite;
  direction: rtl;
}

/* Pause animation on hover */
.animate-scroll:hover,
.animate-scroll-rtl:hover {
  animation-play-state: paused;
}

/* Smooth transitions */
.animate-scroll,
.animate-scroll-rtl {
  will-change: transform;
}

/* Alternative CSS-only marquee effect */
.css-marquee {
  display: flex;
  animation: marquee 20s linear infinite;
}

@keyframes marquee {
  0% {
    transform: translateX(100%);
  }
  100% {
    transform: translateX(-100%);
  }
}

/* Alternative: CSS-only continuous scroll */
.continuous-scroll {
  display: flex;
  animation: continuous 20s linear infinite;
}

@keyframes continuous {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-50%);
  }
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .animate-scroll,
  .animate-scroll-rtl {
    animation-duration: 15s; /* Faster on mobile */
  }
}
</style>
