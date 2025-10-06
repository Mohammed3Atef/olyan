<template>
  <section class="partners-section py-16 bg-white">
    <div class="container mx-auto p-4">
      <!-- Section Header -->
      <div class="text-center mb-12">
        <h2 class="text-4xl md:text-5xl font-bold text-[#2D4F97] mb-4">
          {{ t("homePage.ourPartners") }}
        </h2>
        <p
          class="text-gray-600 text-lg max-w-2xl mx-auto font-arabic"
          dir="rtl"
        >
          {{ t("homePage.weWorkWithBest") }}
        </p>
      </div>

      <div
        v-if="!isLoading && partners.length === 0"
        class="flex justify-center"
      >
        <p class="w-full max-w-md text-center">
          {{ t("noData") }}
        </p>
      </div>

      <!-- Loading State -->
      <div v-if="isLoading" class="text-center py-12">
        <div
          class="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"
        ></div>
        <p class="mt-4 text-gray-600 font-arabic">{{ t("homePage.loading") }}</p>
      </div>

      <!-- Error State -->
      <div v-if="!isLoading && error" class="text-center py-12">
        <p class="text-red-600 font-arabic">{{ error }}</p>
      </div>

      <!-- Partners - Static layout for small lists (<= 2) -->
      <div v-if="!isLoading && partners.length > 0 && partners.length <= 2">
        <div class="flex items-center justify-center gap-10 flex-wrap">
          <div v-for="partner in partners" :key="partner.id" class="partner-slide">
            <div class="partner-logo-container">
              <img :src="partner.logo" :alt="partner.name" class="partner-logo" @error="handleImageError" />
            </div>
          </div>
        </div>
      </div>

      <!-- Partners Slider -->
      <div
        class="partners-slider-container"
        v-else-if="!isLoading && partners.length > 2"
      >
        <Carousel
          :value="partners"
          :numVisible="5"
          :numScroll="1"
          :responsiveOptions="responsiveOptions"
          :circular="partners.length > currentVisible"
          :autoplayInterval="3000"
          :showNavigators="partners.length > currentVisible"
          :showIndicators="false"
          class="partners-carousel"
        >
          <template #item="slotProps">
            <div class="partner-slide">
              <div class="partner-logo-container">
                  <img
                    :src="slotProps.data.logo"
                    :alt="slotProps.data.name"
                    class="partner-logo"
                    @error="handleImageError"
                  />
                </div>
            </div>
          </template>
        </Carousel>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";

// Reactive data
const partners = ref([]);
const isLoading = ref(false);
const error = ref(null);
const { t } = useI18n();

// Methods
const loadPartners = async () => {
  try {
    isLoading.value = true;
    error.value = null;

    const useApiHandler = (await import("~/composables/baseUseFetch.js"))
      .default;

    const partnersResponse = await useApiHandler("clients", "GET");
    if (partnersResponse.success) {
      partners.value = partnersResponse.data.data.map((item) => ({
        name: item.image_url,
        logo: item.image_url,
        website: item.url,
        id: item.id,
      }));
    } else {
      console.error("❌ Failed to fetch types:", partnersResponse.message);
      error.value = partnersResponse.message;
    }
  } catch (err) {
    console.error("Error loading partners:", err);
    error.value = err;
  } finally {
    isLoading.value = false;
  }
};

const openPartnerWebsite = (website) => {
  if (website) {
    window.open(website, "_blank", "noopener,noreferrer");
  }
};

const handleImageError = (event) => {
  // Fallback to a placeholder image
  event.target.src = "/media/imgs/company1.png";
};

// Carousel responsive options
const responsiveOptions = [
  {
    breakpoint: "1024px",
    numVisible: 4,
    numScroll: 1,
  },
  {
    breakpoint: "768px",
    numVisible: 3,
    numScroll: 1,
  },
  {
    breakpoint: "560px",
    numVisible: 2,
    numScroll: 1,
  },
  {
    breakpoint: "480px",
    numVisible: 1,
    numScroll: 1,
  },
];

// Track how many items are visible at current viewport to toggle navigators
const baseVisible = 5;
const currentVisible = ref(baseVisible);
const parsePx = (px) => Number(String(px).replace('px', ''));
const updateVisible = () => {
  let visible = baseVisible;
  const width = import.meta.client ? window.innerWidth : 1920;
  for (const opt of responsiveOptions) {
    if (width <= parsePx(opt.breakpoint)) {
      visible = opt.numVisible;
    }
  }
  currentVisible.value = visible;
};

// Lifecycle hooks
onMounted(() => {
  loadPartners();
  updateVisible();
  if (import.meta.client) {
    window.addEventListener('resize', updateVisible);
  }
});

onBeforeUnmount(() => {
  if (import.meta.client) {
    window.removeEventListener('resize', updateVisible);
  }
});
</script>

<style scoped>
/* Partners Slider Container */
.partners-slider-container {
  max-width: 1200px;
  margin: 0 auto;
}

.partners-carousel {
  width: 100%;
}

.partner-slide {
  padding: 0 1rem;
}

/* Partner Logo Container */
.partner-logo-container {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
}

/* Partner Logo */
.partner-logo {
  max-width: 150px;
  max-height: 100px;
  width: auto;
  height: auto;
  object-fit: contain;
  transition: all 0.3s ease;
  border-radius: 8px;
}



/* RTL Support */
[dir="rtl"] {
  direction: rtl;
  text-align: right;
}

/* Carousel Navigation Styling */
:deep(.p-carousel .p-carousel-next),
:deep(.p-carousel .p-carousel-prev) {
  background: rgba(255, 255, 255, 0.9);
  border: 1px solid #e0e0e0;
  border-radius: 50%;
  width: 3rem;
  height: 3rem;
  color: #666;
  transition: all 0.3s ease;
}

:deep(.p-carousel .p-carousel-next:hover),
:deep(.p-carousel .p-carousel-prev:hover) {
  background: white;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  color: #333;
}

:deep(.p-carousel .p-carousel-content) {
  padding: 1rem 0;
}

/* Responsive Design */
@media (max-width: 768px) {
  .partner-slide {
    padding: 0 0.5rem;
  }

  .partner-item {
    padding: 1.5rem;
    min-height: 100px;
  }

  .partner-logo {
    max-width: 120px;
    max-height: 50px;
  }

  :deep(.p-carousel .p-carousel-next),
  :deep(.p-carousel .p-carousel-prev) {
    width: 2.5rem;
    height: 2.5rem;
  }
}

@media (max-width: 480px) {
  .partner-slide {
    padding: 0 0.25rem;
  }

  .partner-item {
    padding: 1rem;
    min-height: 80px;
  }

  .partner-logo {
    max-width: 100px;
    max-height: 40px;
  }
}

/* Animation for loading */
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.partner-item {
  animation: fadeIn 0.6s ease-out;
}

.partner-item:nth-child(1) {
  animation-delay: 0.1s;
}

.partner-item:nth-child(2) {
  animation-delay: 0.2s;
}

.partner-item:nth-child(3) {
  animation-delay: 0.3s;
}

.partner-item:nth-child(4) {
  animation-delay: 0.4s;
}

.partner-item:nth-child(5) {
  animation-delay: 0.5s;
}

.partner-item:nth-child(6) {
  animation-delay: 0.6s;
}
</style>
