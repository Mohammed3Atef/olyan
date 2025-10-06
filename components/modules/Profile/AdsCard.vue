<template>
  <div>
    <Card class="shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 h-full">
      <!-- Image Section -->
      <template #header>
        <div class="relative">
          <img :src="card.image" :alt="card.title" class="w-full h-64 object-cover rounded-t-lg" />
          <!-- Category Badge -->
        </div>
      </template>

      <!-- Content Section -->
      <template #content>
        <div class="space-y-4">
          <h3 class="text-xl font-bold text-[#2D4F97] leading-tight text-start flex justify-between items-center">
            {{ card.title }}
            <button @click="toggle">
              <Icon name="humbleicons:dots-vertical" class="w-5 h-5 text-[#2D4F97] hover:text-theme-primary" />
            </button>
            <TieredMenu ref="menu" id="overlay_tmenu" :model="items" popup>
              <template #item="{ item }">
                <button @click="() => {
                  if (item.name === 'view') {
                    navigateTo(localePath(`/profile/advertisements/${card.id}`))
                  } else if (item.name === 'edit') {
                    navigateTo(localePath(`/profile/advertisements/${card.id}/edit`))
                  } else if (item.name === 'delete') {
                    openDelete()
                  }
                }"
                  :class="`p-1 flex items-center gap-2 w-full ${item.name === 'delete' ? 'text-[#972D4D] hover:text-theme-primary' : 'text-[#2D4F97] hover:text-theme-primary'}`">
                  <Icon v-if="item.name === 'view'" name="bi:eye-fill" class="w-5 h-5 y" />
                  <Icon v-if="item.name === 'edit'" name="bi:pencil-fill" class="w-5 h-5 y" />
                  <Icon v-if="item.name === 'delete'" name="bi:trash-fill" class="w-5 h-5 y" />

                  <span class="ml-2">{{ item.label }}</span>
                </button>
              </template>
            </TieredMenu>
          </h3>

          <p class="text-gray-600 text-sm leading-relaxed text-start">
            {{ card.description }}
          </p>
        </div>
      </template>
    </Card>
    <Dialog v-model:visible="deleteOpportunity" modal class="custom-dialog md:min-w-[600px] min-w-[80vh] !p-0">
      <h3 class="text-red-500 text-xl">هل انت متاكد من رغبتك في حذف هذه الاعلان؟</h3>
      <div class="flex justify-end gap-2 mt-10">
        <Button class="py-1 rounded-lg !text-lg" type="button" severity="danger" @click="deleteOpportunity = false">نعم
          اريد
          الحذف</Button>
        <Button class="py-1 rounded-lg !text-lg" type="button" @click="deleteOpportunity = false">الرجوع</Button>
      </div>
    </Dialog>
  </div>
</template>

<script setup>
  // Props
  const props = defineProps({
    card: {
      type: Object,
      required: true,
      validator: (card) => {
        return card.title && card.description && card.image
      }
    },
  })

  const localePath = useLocalePath()


  const menu = ref();
  const items = ref([
    {
      label: 'عرض الاعلان',
      name: 'view',
    },
    {
      label: 'تعديل الاعلان',
      name: 'edit',
    },
    {
      separator: true
    },
    {
      label: 'حذف الاعلان',
      name: 'delete',
    },
  ]);

  const toggle = (event) => {
    menu.value.toggle(event);
  };

  const openDelete = () => {
    deleteOpportunity.value = true
  }

  const deleteOpportunity = ref(false)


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
