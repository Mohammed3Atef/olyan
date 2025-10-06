<template>
  <section class="py-16 px-4 ">
    <div class="container mx-auto">
      <!-- Section Header -->
      <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-12 gap-8" data-aos="fade-up">


        <!-- Right Side - Content -->
        <div class="text-start ">
          <!-- Title -->
          <h2 class="text-4xl md:text-5xl font-bold text-[#2D4F97] mb-4">
            {{ t("homePage.externalAdvertisements") }}
          </h2>

          <!-- Subtitle -->
          <p class="text-gray-600 text-lg leading-relaxed max-w-3xl lg:me-auto">
            {{ t("homePage.advisorsSuggest") }}
          </p>
        </div>

      </div>


      <div class="w-full text-center" v-if="opportunitiesLoading">
        <ProgressSpinner />
      </div>

      <div v-if="!opportunitiesLoading && opportunities.length === 0" class="flex justify-center">
        <p class="w-full max-w-md text-center">
          {{ t("noData") }}
        </p>
      </div>

      <!-- Investment Cards Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <InvestmentCard v-for="(card, index) in opportunities" v-if="opportunities.length > 0" :key="index" :card="card"
          :button-variant="index % 2 === 0 ? 'primary' : 'secondary'" @card-click="handleCardClick"
          :show-actions="isLoggedIn && currentUserType === 'USER'"
          @edit="handleEditCard" @delete="handleDeleteCard"
          :data-aos="'fade-up'" :data-aos-delay="index * 100" />
      </div>

      <div v-if="error" class="text-center py-12">
        <p class="text-red-600 font-arabic">{{ error }}</p>
      </div>
      <div class="flex justify-end mt-5">
        <NuxtLink :to="localePath(viewMorePath)" class="text-[#2D4F97]  ">{{ t("opportunities.viewMore") }} ></NuxtLink>

      </div>
    </div>
  </section>
</template>

<script setup>
  // Composables
  const { t } = useI18n()
  const router = useRouter()
  const localePath = useLocalePath()

  const opportunities = ref([])
  const error = ref(null)
  const opportunitiesLoading = ref(false)
  const useApiHandler = (await import('~/composables/baseUseFetch.js')).default

  // Auth state
  const authStore = useUserAuth()
  const isLoggedIn = computed(() => authStore.userIsLoggedIn)
  const currentUserType = computed(() => (authStore.authedUserData?.type || authStore.authedUserData?.user_type || '').toString().toUpperCase())

  const handleCardClick = (card) => {
    if (!card?.id) return
    if (isLoggedIn.value && currentUserType.value === 'USER') return
    router.push(localePath(`/advertisements/${card.id}`))
  }

  const handleEditCard = (card) => {
    if (!card?.id) return
    router.push(localePath(`/profile/advertisements/${card.id}/edit`))
  }

  const handleDeleteCard = async (card) => {
    if (!card?.id) return
    try {
      await useApiHandler(`chances/${card.id}`, 'DELETE')
      opportunities.value = opportunities.value.filter(c => c.id !== card.id)
    } catch (e) {
      console.error('Failed to delete card', e)
    }
  }

  const mapItems = (items) => {
    return (items || [])
      .slice(0, 4)
      .map(item => ({
        title: item.name || item.title,
        image: item.image,
        id: item.id,
        description: item.description || item.desc,
        category: item.type_label || item.type,
        buttonText: ''
      }))
  }

  const fetchUserOrGeneral = async () => {
    // If logged-in USER, try to load his added advertisements
    if (isLoggedIn.value && currentUserType.value === 'USER') {
      const userResp = await useApiHandler('chances?type=2', 'GET')
      if (userResp?.success) {
        const mapped = mapItems(userResp.data?.data)
        if (mapped.length > 0) {
          return mapped
        }
      }
      // fall through to general if empty or failed
    }

    const generalResp = await useApiHandler('general/chances?type=2', 'GET')
    if (generalResp?.success) {
      return mapItems(generalResp.data?.data)
    }
    throw new Error(generalResp?.message || 'Failed to load advertisements')
  }

  onMounted(async () => {
    try {
      opportunitiesLoading.value = true
      error.value = null
      const data = await fetchUserOrGeneral()
      opportunities.value = data
    } catch (err) {
      console.error('❌ Error while fetching types:', err)
      error.value = err?.message || err
    } finally {
      opportunitiesLoading.value = false
    }
  })

  const viewMorePath = computed(() => {
    if (isLoggedIn.value && currentUserType.value === 'USER') {
      return '/profile/advertisements'
    }
    return '/advertisements'
  })




</script>

<style scoped>
  /* Additional custom styles if needed */
</style>
