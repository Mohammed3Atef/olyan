<template>
  <section class="py-16 px-4 ">
    <div class="container mx-auto">
      <!-- Section Header -->
      <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-12 gap-8" data-aos="fade-up">

        
        <!-- Right Side - Content -->
        <div class="text-start ">
          <!-- Title -->
          <h2 class="text-4xl md:text-5xl font-bold text-[#2D4F97] mb-4">
            أفكار مشاريع ناجحة تبحث عن ممولين
          </h2>
          
          <!-- Subtitle -->
          <p class="text-gray-600 text-lg leading-relaxed max-w-3xl lg:me-auto">
            العديد من الرياديين المبدعينلديهم افكار مشاريع عظيمة و بدؤا بها و يبحثون عن ممولين
          </p>
        </div>
                <!-- Left Side - Button -->
                <div class=" ">
          <Button 
            unstyled
            class="bg-transparent border-2 border-[#F1922F] text-[#F1922F] hover:bg-[#F1922F] hover:text-white px-6 py-2 rounded-md font-medium transition-all duration-300 hover:shadow-lg text-sm"
            @click="viewAllOpportunities"
          >
          + إدراج فرصة إستثمار
          </Button>
        </div>
      </div>
      
      <!-- Investment Cards Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <InvestmentCard
          v-for="(card, index) in investmentCards"
          :key="index"
          :card="card"
          :button-variant="index % 2 === 0 ? 'primary' : 'secondary'"
          @card-click="handleCardClick"
          :data-aos="'fade-up'"
          :data-aos-delay="index * 100"
        />
      </div>

      <NuxtLink to="/investment-opportunities" class="text-[#2D4F97] mt-5 flex justify-end">شاهد المزيد  ></NuxtLink>
    </div>
  </section>
</template>

<script setup>
// Composables
const { t } = useI18n()

// Investment cards data
const investmentCards = computed(() => [
  {
    id: 1,
    title: t('investment.cards.card1.title'),
    description: t('investment.cards.card1.description'),
    image: '/imgs/frame.png',
    category: t('investment.cards.card1.category'),
    buttonText: t('investment.cards.card1.button')
  },
  {
    id: 2,
    title: t('investment.cards.card2.title'),
    description: t('investment.cards.card2.description'),
    image: '/imgs/frame.png',
    category: t('investment.cards.card2.category'),
    buttonText: t('investment.cards.card2.button')
  },
  {
    id: 3,
    title: t('investment.cards.card3.title'),
    description: t('investment.cards.card3.description'),
    image: '/imgs/frame.png',
    category: t('investment.cards.card3.category'),
    buttonText: t('investment.cards.card3.button')
  },
  {
    id: 4,
    title: t('investment.cards.card4.title'),
    description: t('investment.cards.card4.description'),
    image: '/imgs/frame.png',
    category: t('investment.cards.card4.category'),
    buttonText: t('investment.cards.card4.button')
  }
])

// Methods
const handleCardClick = (card) => {
  console.log('Card clicked:', card)
  // Handle card click navigation or action
  // You can emit this to parent or use router.push
}

const viewAllOpportunities = () => {
  console.log('View all opportunities clicked')
  // Navigate to opportunities page
  // navigateTo('/investment-opportunities')
}
</script>

<style scoped>
/* Additional custom styles if needed */
</style>
