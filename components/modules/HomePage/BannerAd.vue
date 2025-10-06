<template>
  <section class="container mx-auto">
    <div class="banner-ad-section p-8 rounded-xl"
      style="background-image: url('/imgs/banner.jpg'); background-size: cover; background-position: center; background-repeat: no-repeat;">
      <!-- Content -->
      <div class="lg:flex justify-between items-center gap-6">
        <!-- Image 25% on large screens -->
        <div class="w-full lg:w-1/4 lg:ps-6 mb-6 lg:mb-0">
          <NuxtImg :src="image_url" alt="Orange" class="w-full rounded-lg object-contain"/>
        </div>

        <!-- Text 75% on large screens -->
        <div class="mb-6 w-full lg:w-3/4">
  
          <h3 class="text-orange-400 text-lg md:text-xl lg:text-2xl font-semibold mb-4">
            {{ title }}
          </h3>
          <p class="text-white/90 text-sm md:text-base leading-relaxed max-w-2xl">{{ description }}
          </p>
        </div>


      </div>
    </div>
  </section>
</template>

<script setup>
  defineProps(['title', 'description', 'image_url'])

</script>

<style scoped>

  /* Custom Banner Button */
  :deep(.custom-banner-button) {
    background: var(--theme-primary);
    border: 2px solid var(--theme-primary);
    color: white;
    padding: 0.875rem 2rem;
    border-radius: 0.75rem;
    font-weight: 700;
    font-size: 1rem;
    transition: all 0.3s ease;
    font-family: "AbdElRadyPro", "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
    box-shadow: 0 4px 15px rgba(241, 146, 47, 0.3);
  }

  :deep(.custom-banner-button:hover) {
    background: #d17a26;
    border-color: #d17a26;
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(241, 146, 47, 0.4);
  }

  :deep(.custom-banner-button:active) {
    transform: translateY(0);
  }

  :deep(.custom-banner-button:focus) {
    outline: none;
    box-shadow: 0 0 0 3px rgba(241, 146, 47, 0.3);
  }

  /* Responsive Design */
  @media (max-width: 768px) {
    .banner-ad-section {
      padding: 1rem;
    }

    .relative.overflow-hidden {
      min-height: 180px;
    }

    .text-2xl {
      font-size: 1.5rem;
    }

    .text-lg {
      font-size: 1rem;
    }

    .text-sm {
      font-size: 0.875rem;
    }

    :deep(.custom-banner-button) {
      font-size: 0.875rem;
      padding: 0.75rem 1.5rem;
    }
  }

  /* RTL Support */
  [dir="rtl"] {
    direction: rtl;
    text-align: right;
  }

  /* Animation for decorative elements */
  @keyframes float {

    0%,
    100% {
      transform: translateY(0px);
    }

    50% {
      transform: translateY(-10px);
    }
  }

  .absolute.w-16 {
    animation: float 6s ease-in-out infinite;
  }

  .absolute.w-8 {
    animation: float 4s ease-in-out infinite reverse;
  }
</style>
