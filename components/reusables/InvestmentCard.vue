<template>
  <Card class="shadow-2xl transition-all duration-300 hover:scale-105 h-full cursor-pointer" @click="$emit('cardClick', card)">
    <!-- Image Section -->
    <template #header>
      <div class="relative">
        <img :src="card.image" :alt="card.title" class="w-full h-48 object-cover rounded-t-lg" />
        <!-- Category Badge -->
        <div class="absolute top-4 left-0 bg-[#F1922F] text-white px-3 py-2 rounded-r-md text-xs font-medium">
          {{ card.category || '-' }}

        </div>
        <!-- Actions menu (optional) -->
        <div v-if="showActions" class="absolute top-2 right-2">
          <button
            class="w-9 h-9 rounded-full bg-white/90 backdrop-blur shadow flex items-center justify-center hover:bg-white transition"
            @click.stop="toggleMenu"
          >
            <span class="sr-only">Actions</span>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5 text-gray-700">
              <path d="M12 7a2 2 0 110-4 2 2 0 010 4zm0 7a2 2 0 110-4 2 2 0 010 4zm-2 5a2 2 0 104 0 2 2 0 00-4 0z" />
            </svg>
          </button>
          <div v-if="isMenuOpen" class="mt-2 w-36 bg-white border border-gray-200 rounded-lg shadow-xl absolute right-0 z-10" @click.stop>
            <button class="w-full text-left px-4 py-2 text-sm hover:bg-gray-50" @click="handleEdit">تعديل</button>
            <button class="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50" @click="handleDelete">حذف</button>
          </div>
        </div>
      </div>
    </template>

    <!-- Content Section -->
    <template #content>
      <div class="space-y-4">
        <h3 class="text-xl font-bold text-[#2D4F97] leading-tight text-start">
          {{ card.title }}
        </h3>

        <p class="text-gray-600 text-sm leading-relaxed text-start">
          {{ card.description }}
        </p>
      </div>
    </template>

    <!-- <template #footer>
      <Button :label="card.buttonText || ' إدراج إستثمار'" class="custom-orange-outline-btn w-full" outlined
        @click="$emit('cardClick', card)" />
    </template> -->
  </Card>
</template>

<script setup>
  // Props
  const props = defineProps({
    card: {
      type: Object,
      required: true,
      validator: (card) => {
        // Only validate fields actually used in the template
        return Boolean(card && card.title && card.image)
      }
    },
    buttonVariant: {
      type: String,
      default: 'primary',
      validator: (value) => ['primary', 'secondary'].includes(value)
    },
    showActions: {
      type: Boolean,
      default: false
    }
  })

  // Emits
  const emit = defineEmits(['cardClick', 'edit', 'delete'])

  const isMenuOpen = ref(false)
  const toggleMenu = () => {
    isMenuOpen.value = !isMenuOpen.value
  }
  const closeMenu = () => {
    isMenuOpen.value = false
  }
  const handleEdit = () => {
    closeMenu()
    emit('edit', props.card)
  }
  const handleDelete = () => {
    closeMenu()
    emit('delete', props.card)
  }




</script>

<style scoped>

  /* Additional hover effects */
  .group:hover .bg-white {
    transform: translateY(-2px);
  }

  /* Custom Orange Outline Button */
  :deep(.custom-orange-outline-btn) {
    background: transparent;
    border: 2px solid var(--theme-primary);
    color: var(--theme-primary);
    padding: 0.75rem 1.5rem;
    border-radius: 0.5rem;
    font-weight: 600;
    font-size: 0.875rem;
    transition: all 0.3s ease;
    font-family: 'AbdElRadyPro', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  }

  :deep(.custom-orange-outline-btn:hover) {
    background: var(--theme-primary);
    color: white;
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(241, 146, 47, 0.3);
  }

  :deep(.custom-orange-outline-btn:active) {
    transform: translateY(0);
  }

  :deep(.custom-orange-outline-btn:focus) {
    outline: none;
    box-shadow: 0 0 0 3px rgba(241, 146, 47, 0.2);
  }
</style>
