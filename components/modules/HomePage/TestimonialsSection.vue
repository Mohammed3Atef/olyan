<template>
  <section class="testimonials-section py-16 bg-[#F0F3FA] ">
    <div class="container mx-auto px-4 py-16">
      
      <!-- Profile Images Row with Popup -->
      <div class="relative flex justify-center items-center mb-12 gap-12">
        <!-- Profile Images -->
        <div 
          v-for="(testimonial, index) in testimonials" 
          :key="index"
          class="transition-all duration-500 ease-out cursor-pointer relative mb-16 hover:scale-110"
          :class="{
            'scale-125 z-20': index === activeTestimonial,
            'scale-100 opacity-70 z-10': index !== activeTestimonial
          }"
          @click="setActiveTestimonial(index)"
        >
          <!-- Profile Image -->
          <div class="relative">
            <!-- Main Profile Image -->
            <div 
              class="w-16 h-16 rounded-full overflow-hidden  transition-all duration-300"
              :class="{
                'border-blue-400 shadow-lg': index === activeTestimonial,
                'border-gray-300': index !== activeTestimonial,
                'w-20 h-20': index === activeTestimonial
              }"
            >
              <img 
                :src="testimonial.image" 
                :alt="testimonial.name"
                class="w-full h-full object-cover"
                @error="handleImageError"
              />
            </div>
            
            <!-- Outer Ring for Active -->
            <div 
              v-if="index === activeTestimonial"
              class="absolute inset-0 w-24 h-24 rounded-full border-2 border-blue-200 -m-2"
            ></div>

            <!-- Testimonial Popup with Transition -->
            <Transition
              name="testimonial-slide"
              mode="out-in"
            >
              <div 
                v-if="index === activeTestimonial"
                :key="index"
                class="absolute top-full left-1/2 transform -translate-x-1/2 mt-4 z-30"
              >
                <!-- Speech Bubble -->
                <div class="bg-white rounded-2xl shadow-xl  p-8 w-96 md:w-[700px] relative">
                  <!-- Testimonial Text -->
                  <p class="text-gray-700 text-base leading-relaxed font-arabic text-start" dir="rtl">
                    {{ currentTestimonial.text }}
                  </p>
                  
                  <!-- Arrow pointing up to profile -->
                  <div class="absolute bottom-full left-1/2 transform -translate-x-1/2">
                    <div class="w-0 h-0 border-l-8 border-r-8 border-b-8 border-l-transparent border-r-transparent border-b-white"></div>
                    <div class="w-0 h-0 border-l-9 border-r-9 border-b-9 border-l-transparent border-r-transparent border-b-gray-200 absolute -bottom-px left-1/2 transform -translate-x-1/2"></div>
                  </div>
                </div>
              </div>
            </Transition>
          </div>
        </div>
      </div>

   
      
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'

// Reactive data
const activeTestimonial = ref(2) // Start with middle testimonial (index 2)
const testimonials = ref([])

// Computed
const currentTestimonial = computed(() => {
  return testimonials.value[activeTestimonial.value] || {}
})

// Methods
const setActiveTestimonial = (index) => {
  // Add a small delay to allow smooth transition between testimonials
  if (activeTestimonial.value !== index) {
    activeTestimonial.value = index
  }
}

const handleImageError = (event) => {
  // Fallback to a default avatar if image fails to load
  event.target.src = '/media/imgs/profile.png'
}

// Load testimonials data
const loadTestimonials = async () => {
  try {
    const response = await fetch('/data/testimonials.json')
    testimonials.value = await response.json()
  } catch (error) {
    console.error('Error loading testimonials:', error)
    // Fallback testimonials if file doesn't load
    testimonials.value = [
      {
        name: "محمد أحمد",
        position: "صاحب مطعم بالرياض",
        text: "أفضل منصة استثمار استخدمتها. الأمان والشفافية في أعلى مستوياتها والخدمة ممتازة جداً",
        image: "/media/imgs/profile.png",
        rating: 5
      },
      {
        name: "سارة خالد", 
        position: "مديرة متجر إلكتروني",
        text: "أفضل منصة استثمار استخدمتها. الأمان والشفافية في أعلى مستوياتها والخدمة ممتازة جداً",
        image: "/media/imgs/profile.png",
        rating: 5
      },
      {
        name: "علي حسن",
        position: "مالك مطعم شهير", 
        text: "أفضل منصة استثمار استخدمتها. الأمان والشفافية في أعلى مستوياتها والخدمة ممتازة جداً",
        image: "/media/imgs/profile.png",
        rating: 4
      },
      {
        name: "فاطمة الزهراء",
        position: "رائدة أعمال",
        text: "خدمة عملاء متميزة وأدوات تحليل متطورة. أنصح بها بشدة لكل من يريد الاستثمار بأمان",
        image: "/media/imgs/profile.png", 
        rating: 5
      },
      {
        name: "أحمد السالم",
        position: "مستثمر",
        text: "منصة رائعة ساعدتني في تحقيق أهدافي الاستثمارية. الواجهة سهلة الاستخدام والدعم ممتاز",
        image: "/media/imgs/profile.png",
        rating: 4
      }
    ]
  }
}

// Lifecycle hooks
onMounted(() => {
  loadTestimonials()
})
</script>

<style scoped>


/* Smooth transitions for profile images */
/* .transition-all {
  transition: all 0.3s ease;
}

/* Testimonial slide transition */
/* .testimonial-slide-enter-active,
.testimonial-slide-leave-active {
  transition: all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1);
} */ 

.testimonial-slide-enter-from {
  opacity: 0;
  transform: translateX(-50%) translateY(-10px) scale(0.95);
}

.testimonial-slide-leave-to {
  opacity: 0;
  transform: translateX(-50%) translateY(10px) scale(0.95);
}

.testimonial-slide-enter-to,
.testimonial-slide-leave-from {
  opacity: 1;
  transform: translateX(-50%) translateY(0) scale(1);
}


/* Responsive spacing for profile images */
@media (max-width: 768px) {
  /* .space-x-12 > * + * {
    margin-left: 1.5rem;
  } */
  
  /* Smaller popup on mobile */
  .w-96 {
    width: 20rem;
  }
}
</style>
