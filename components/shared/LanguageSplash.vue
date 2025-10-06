<template>
  <Transition name="splash" appear>
    <div 
      v-if="isVisible" 
      class="fixed inset-0 z-50 flex items-center justify-center bg-theme-secondary"
      :class="{ 'animate-fade-out': isClosing }"
    >
      <!-- Background Pattern -->
      <div class="absolute inset-0 opacity-10">
        <div class="absolute top-10 left-10 w-32 h-32 border border-theme-primary rounded-full"></div>
        <div class="absolute top-40 right-20 w-24 h-24 border border-theme-primary rounded-full"></div>
        <div class="absolute bottom-20 left-1/4 w-16 h-16 border border-theme-primary rounded-full"></div>
        <div class="absolute bottom-40 right-1/3 w-20 h-20 border border-theme-primary rounded-full"></div>
      </div>

      <!-- Main Content -->
      <div class="text-center z-10 px-4">
        <!-- Logo -->
        <div class="mb-8 animate-bounce-slow">
          <img 
            src="/imgs/footer-logo.svg" 
            alt="Olyan Logo" 
            class="h-24 w-auto mx-auto"
          />
        </div>

        <!-- Loading Animation -->
        <div class="mb-6">
          <div class="flex items-center justify-center space-x-2">
            <div class="w-3 h-3 bg-theme-primary rounded-full animate-pulse"></div>
            <div class="w-3 h-3 bg-theme-primary rounded-full animate-pulse" style="animation-delay: 0.2s"></div>
            <div class="w-3 h-3 bg-theme-primary rounded-full animate-pulse" style="animation-delay: 0.4s"></div>
          </div>
        </div>

        <!-- Language Switch Message -->
        <div class="text-theme-white">
 
          <p class="text-blue-200 text-lg">
            {{ currentLang === 'ar' ? 'يرجى الانتظار...' : 'Please wait...' }}
          </p>
        </div>

        <!-- Progress Bar -->
        <div class="mt-8 w-64 mx-auto">
          <div class="bg-blue-800 rounded-full h-2 overflow-hidden">
            <div 
              class="bg-theme-primary h-full rounded-full transition-all duration-1000 ease-out"
              :style="{ width: progress + '%' }"
            ></div>
          </div>
        </div>

        <!-- Percentage -->
        <div class="mt-4 text-theme-white font-medium">
          {{ Math.round(progress) }}%
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'

const props = defineProps({
  isVisible: {
    type: Boolean,
    default: false
  },
  currentLang: {
    type: String,
    default: 'ar'
  }
})

const emit = defineEmits(['complete'])

const progress = ref(0)
const isClosing = ref(false)

const startProgress = () => {
  progress.value = 0
  let progressInterval = null
  
  const updateProgress = () => {
    progress.value += Math.random() * 8 + 3 // Slower, more controlled increment
    
    if (progress.value >= 90) {
      progress.value = 90
      clearInterval(progressInterval)
      
      // Wait a bit then complete regardless
      setTimeout(() => {
        completeProgress()
      }, 800)
    }
  }
  
  progressInterval = setInterval(updateProgress, 150)
}


const completeProgress = () => {
  progress.value = 100
  
  setTimeout(() => {
    isClosing.value = true
    
    // Complete the process
    setTimeout(() => {
      emit('complete')
    }, 500)
  }, 300)
}

watch(() => props.isVisible, (newValue) => {
  if (newValue) {
    isClosing.value = false
    startProgress()
  }
})
</script>

<style scoped>
/* Splash screen transitions */
.splash-enter-active, .splash-leave-active {
  transition: opacity 0.5s ease;
}

.splash-enter-from, .splash-leave-to {
  opacity: 0;
}

/* Custom animations */
@keyframes bounce-slow {
  0%, 20%, 50%, 80%, 100% {
    transform: translateY(0);
  }
  40% {
    transform: translateY(-10px);
  }
  60% {
    transform: translateY(-5px);
  }
}

.animate-bounce-slow {
  animation: bounce-slow 2s infinite;
}

.animate-fade-out {
  animation: fade-out 0.5s ease-out forwards;
}

@keyframes fade-out {
  from {
    opacity: 1;
    transform: scale(1);
  }
  to {
    opacity: 0;
    transform: scale(0.95);
  }
}

/* Pulse animation with delays */
.animate-pulse {
  animation: pulse 1.5s infinite;
}

@keyframes pulse {
  0%, 100% {
    opacity: 1;
    transform: scale(1);
  }
  50% {
    opacity: 0.5;
    transform: scale(1.1);
  }
}
</style>
