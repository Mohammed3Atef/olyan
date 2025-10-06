<template>
  <section class="py-16 bg-[#F0F3FA]">
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">


      <!-- Cards Slider Section - Left Side (65%) -->
      <div class="lg:col-span-8 overflow-hidden">
        <div class="w-full text-center" v-if="servicesLoading">
          <ProgressSpinner />
        </div>

        <div v-if="!servicesLoading && services.length === 0" class="flex justify-center">
          <p class="w-full max-w-md text-center">
            {{ t("noData") }}
          </p>
        </div>

        <div class="relative" v-if="services.length > 0">
          <Carousel ref="carousel" :value="services" :numVisible="3" :numScroll="1"
            :responsiveOptions="responsiveOptions" :circular="true" :autoplayInterval="5000"
            class="investment-carousel bg-transparent">
            <template #item="{ data }">
              <div class="px-3">
                <Card class="relative rounded-2xl transition-all duration-300 group">
                  <template #header>
                    <div class="relative h-72 overflow-hidden">
                      <img :src="data.image" :alt="data.title"
                        class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110 rounded-2xl" />

                      <!-- Orange Badge -->
                      <div v-if="data.recommended"
                        class="absolute top-4 left-0 bg-[#F1922F] text-white text-xs px-4 py-2 rounded-r-lg font-medium">
                        مقترح نوصي به
                      </div>

                      <!-- Dark Overlay with Stats - Show on Hover Only for ALL cards -->
                      <div v-if="data.overlay"
                        class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent flex flex-col items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div class="text-center space-y-3">
                          <div class="flex items-center justify-center mb-4">
                            <NuxtImg src="/imgs/watch.png" alt="Watch" class="w-6 h-6" />
                          </div>
                          <p class="text-sm font-medium">شاهد المزيد</p>
                          <div class="flex items-center justify-center mb-4">
                            <NuxtImg src="/imgs/share.png" alt="Share" class="w-6 h-6" />
                          </div>
                          <p class="text-sm font-medium">مشاركة 1452</p>
                          <div class="flex items-center justify-center mb-4">
                            <NuxtImg src="/imgs/love.png" alt="love" class="w-6 h-6" />
                          </div>
                          <p class="text-sm font-medium">مفضلة</p>

                        </div>
                      </div>
                    </div>
                  </template>

                  <template #content>
                    <h3 class="text-lg font-bold text-[#2D4F97]">
                      {{ data.title }}
                    </h3>
                  </template>
                </Card>
              </div>
            </template>
          </Carousel>

          <!-- Custom Navigation Arrows -->
          <button @click="prevSlide" class="absolute left-4 top-1/2 -translate-y-1/2 z-20">
            <NuxtImg src="/imgs/slide arrow.png" alt="Previous" class="rotate-180 " />
          </button>

          <button @click="nextSlide" class="absolute right-4 top-1/2 -translate-y-1/2 z-20">
            <NuxtImg src="/imgs/slide arrow.png" alt="Next" class="" />
          </button>
        </div>

        <div v-if="error" class="text-center py-12">
          <p class="text-red-600 font-arabic">{{ error }}</p>
        </div>

      </div>
      <!-- Text Section - Right Side (35%) -->
      <div class="lg:col-span-4 px-4">
        <div class="container mx-auto">
          <div class="space-y-4">
            <h2 class="text-4xl md:text-5xl font-bold text-[#2D4F97]">
              {{ t('services.badge') }}
            </h2>
            <p class="text-gray-600 text-lg leading-relaxed">
              {{ t('slider.subtitle') }}
            </p>
          </div>

          <!-- <Button unstyled
            class="bg-[#2D4F97] hover:bg-[#1e3a6f] text-white px-8 py-4 rounded-lg font-medium transition-all duration-300 hover:shadow-lg mt-6">
            شاهد خدمات المنصة
          </Button> -->
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
  // const services = [
  //   {
  //     title: "عنوان الخدمة",
  //     image: "/imgs/frame.png",
  //     recommended: true,
  //     overlay: false,
  //   },
  //   {
  //     title: "عنوان الخدمة",
  //     image: "/imgs/frame.png",
  //     recommended: true,
  //     overlay: false,
  //   },
  //   {
  //     title: "عنوان الخدمة",
  //     image: "/imgs/frame.png",
  //     recommended: true,
  //     overlay: true,
  //   },
  //   {
  //     title: "عنوان الخدمة",
  //     image: "/imgs/frame.png",
  //     recommended: true,
  //     overlay: false,
  //   },
  //   {
  //     title: "عنوان الخدمة",
  //     image: "/imgs/frame.png",
  //     recommended: true,
  //     overlay: false,
  //   },
  // ];



  // Responsive options for carousel
  const responsiveOptions = ref([
    {
      breakpoint: '1024px',
      numVisible: 2,
      numScroll: 1
    },
    {
      breakpoint: '768px',
      numVisible: 1,
      numScroll: 1
    }
  ])

  // Carousel ref and navigation methods
  const carousel = ref(null)

  const nextSlide = () => {
    if (carousel.value) {
      carousel.value.next()
    }
  }

  const prevSlide = () => {
    if (carousel.value) {
      carousel.value.prev()
    }
  }

  const { t } = useI18n();

  const services = ref([])
  const error = ref(null)
  const servicesLoading = ref(false)
  const useApiHandler = (await import('~/composables/baseUseFetch.js')).default

  onMounted(async () => {
    try {
      servicesLoading.value = true
      error.value = null
      console.log('📥 Fetching types request...')

      const servicesResponse = await useApiHandler('services', 'GET')
      if (servicesResponse.success) {
        services.value = servicesResponse.data.data.map(item => ({
          title: item.name,
          image: item.image,
          recommended: false,
          overlay: false,
          id: item.id
        }))
      } else {
        console.error('❌ Failed to fetch types:', servicesResponse.message)
        error.value = servicesResponse.message
      }
    } catch (err) {
      console.error('❌ Error while fetching types:', err)
      error.value = err
    } finally {
      servicesLoading.value = false
    }
  })

</script>

<style scoped>

  /* Completely hide ALL default carousel navigation and indicators */
  :deep(.p-carousel-prev),
  :deep(.p-carousel-next),
  :deep(.p-carousel-prev-button),
  :deep(.p-carousel-next-button) {
    display: none !important;
    visibility: hidden !important;
    opacity: 0 !important;
  }

  /* Hide ALL types of carousel indicators/dots */
  :deep(.p-carousel-indicators),
  :deep(.p-carousel-indicator),
  :deep(.p-carousel-indicator-list),
  :deep(.investment-carousel .p-carousel-indicators),
  :deep(.investment-carousel .p-carousel-indicator),
  :deep(.p-carousel .p-carousel-indicators) {
    display: none !important;
    visibility: hidden !important;
    opacity: 0 !important;
  }

  /* Remove carousel container padding and ensure clean layout */
  :deep(.investment-carousel) {
    .p-carousel-content {
      .p-carousel-container {
        .p-carousel-items-content {
          .p-carousel-items-container {
            margin: 0;
            padding: 0;
          }
        }
      }
    }
  }

  /* Remove any default card shadows */
  :deep(.p-card) {
    box-shadow: none !important;
    background: transparent !important;
  }

  /* Ensure carousel takes full width without default controls interfering */
  :deep(.investment-carousel .p-carousel) {
    position: relative;
  }

  /* Hide any remaining navigation elements */
  :deep(.investment-carousel button[class*="carousel"]) {
    display: none !important;
  }
</style>