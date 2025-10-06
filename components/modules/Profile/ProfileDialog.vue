<script setup>
    // import { ref } from 'vue'
    defineProps({
        heading: { type: String, required: true },
        description: { type: String, required: true },
        visible: { type: Boolean, required: true }
    })

    const emit = defineEmits(['update:visible'])

    const localVisible = defineModel('visible')

    const onHide = () => {
        localVisible.value = false
        emit('update:visible', false)
    }
</script>

<template>
    <ClientOnly>
        <!-- eslint-disable -->
        <Dialog v-model:visible="localVisible" modal @hide="onHide" :closable="false" class="md:w-[520px] w-[96vw]">
            <div>
                <h2 class="text-[#20386B] text-3xl font-bold mb-4 ">
                    {{ heading }}
                </h2>
                <p class="text-[#626C80] mb-6 ">{{ description }}</p>
                <slot />
            </div>
        </Dialog>
    </ClientOnly>
</template>