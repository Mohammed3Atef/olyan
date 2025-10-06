<template>
  <section
    class="py-10 text-center"
    data-aos="fade-down"
    data-aos-duration="500"
    id="companies"
  >
    <div class="container mx-auto" ref="com">
      <!-- Section Title -->
      <div class="mb-6">
        <img
          src="/media/imgs/comLogo.svg"
          alt="Flows Pay Logo"
          class="mx-auto w-50"
        />
        <h2 class="text-2xl font-bold mt-2">{{ t("delivery") }}</h2>
      </div>

      <!-- PrimeVue Carousel -->
      <div class="" v-if="companies.length > 0">
        <Carousel
          v-if="companies.length > 0"
          :value="companies"
          :numVisible="4"
          :numScroll="4"
          :responsiveOptions="responsiveOptions"
          :circular="true"
          :autoplayInterval="3000"
          class="w-full"
        >
          <template #item="slotProps">
            <div class="p-4">
              <div class="border rounded-lg p-6 bg-white shadow-md text-center">
                <img
                  :src="slotProps.data.image_url || '/media/imgs/dilImg.png'"
                  alt="Company Logo"
                  class="mx-auto w-24 h-24 rounded-full border"
                />
                <h3 class="font-bold text-lg mt-4">
                  {{ slotProps.data.title }}
                </h3>
                <p class="text-[#636363] mt-2 text-sm min-h-[80px]">
                  {{ slotProps.data.desc }}
                </p>
              </div>
            </div>
          </template>
        </Carousel>
      </div>

      <!-- Loading State -->
      <!-- <div v-else><Loading/></div> -->
      <div v-if="companies.length === 0" class="flex justify-center">
        <Message severity="warn" class="w-full max-w-md">
          {{ t("noData") }}
        </Message>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from "vue";
import baseUseFetch from "@/composables/baseUseFetch";

const companies = ref([]);
const isLoading = ref(false);
const error = ref(null);
const { t } = useI18n();
const fetchDeliveryCompanies = async () => {
  try {
    isLoading.value = true;
    error.value = null;

    const response = await baseUseFetch("delivery_companies??all=1", "GET");
    if (response?.data.data) {
      companies.value = response.data.data.map((company) => ({
        title: company.title,
        desc: company.desc,
        image_url: company.image_url || company.base_url + company.image,
      }));
    }
  } catch (err) {
    error.value = "Failed to fetch data.";
    console.error("API Error:", err);
  } finally {
    isLoading.value = false;
  }
};

const responsiveOptions = [
  { breakpoint: "1024px", numVisible: 3, numScroll: 1 },
  { breakpoint: "768px", numVisible: 2, numScroll: 1 },
  { breakpoint: "560px", numVisible: 1, numScroll: 1 },
];

onMounted(fetchDeliveryCompanies);
</script>
