<template>
    <ClientOnly>
        <div class="sm:p-16 p-8 bg-white lg:mx-10 shadow-lg rounded-md">
            <h1 class="text-[#20386B] text-3xl font-bold mb-4">
                {{ heading }}
            </h1>
            <p class="text-[#626C80] mb-8 ">{{ description }}</p>

            <slot />
        </div>
    </ClientOnly>
</template>

<script setup>
    defineProps({
        heading: String,
        description: String
    })
</script>