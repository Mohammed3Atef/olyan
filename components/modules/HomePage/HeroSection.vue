<template>
  <section class=" " style="background-image: url('/imgs/hero-shape.png'); background-size: cover; background-position: center; background-repeat: no-repeat;">


    <div
        class="flex flex-col items-center justify-center p-16 space-y-16"
      >
        <!-- Text Content - TOP SECTION -->
        <div class="text-center my-10 " >
          <h4 class="text-3xl text-[#2D4F97] mb-3 font-semibold">
            {{ $t("hero.badge") }}
          </h4>
          <div class="space-y-6">
            <h1
              class="text-5xl md:text-6xl lg:text-7xl font-bold text-[#2D4F97]"
            >
              {{ $t("hero.title") }}
            </h1>
            <p
              class="text-xl md:text-2xl text-gray-600 leading-relaxed  mx-auto font-medium"
            >
              {{ $t("hero.subtitle") }}
            </p>
          </div>

          <div class="flex flex-col sm:flex-row gap-4 pt-8 justify-center">
            <NuxtLink
              :to="localePath('/contact-us')"
              unstyled
              class="!bg-[#F1922F] hover:!bg-[#d17a26] !border-[#F1922F] !text-white px-8 py-3 text-base font-medium rounded-md transition-all duration-300 hover:shadow-xl hover:scale-105 border-2"
            >
              {{ $t("hero.secondaryButton") }}
            </NuxtLink>
     
          </div>
        </div>

        <!-- Laptop Banner - BOTTOM SECTION -->
        <div class="lg:flex items-center justify-between gap-5 bg-[#010101] p-8 rounded-lg mt-10">
          <div class="w-full lg:w-[65%] ps-10">
            <div
              class="bg-[#ffffff2a] text-white px-8 py-2 rounded-full text-xs font-medium w-fit mb-3"
            >
              {{ t("homePage.advertisement") }}
            </div>
            <h3
              class="text-2xl lg:text-3xl font-bold mb-4 text-start leading-relaxed text-white"
            >
              {{ title }}
            </h3>

            <p
              class="text-gray-300 text-start leading-relaxed mb-8 text-base lg:text-lg w-[85%]"
            >
              {{ description }}
            </p>
          </div>
          <!-- Advertisement Image -->
          <div class="w-full lg:w-[35%]">
            <img
              :src="image_url || '/imgs/laptop.png'"
              alt="Advertisement Image"
            />
          </div>
        </div>
      </div>
  </section>
</template>

<script setup>
// No additional logic needed for now
const localePath = useLocalePath();
const { t } = useI18n();
defineProps(["title", "description", "image_url"]);
</script>

<style scoped>
/* Custom animations */
@keyframes float {
  0%,
  100% {
    transform: translateY(0px);
  }

  50% {
    transform: translateY(-10px);
  }
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes slideInRight {
  from {
    opacity: 0;
    transform: translateX(30px);
  }

  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.animate-float {
  animation: float 3s ease-in-out infinite;
}

.animate-fade-in-up {
  animation: fadeInUp 0.8s ease-out forwards;
}

.animate-slide-in-right {
  animation: slideInRight 0.8s ease-out forwards;
}





</style>
