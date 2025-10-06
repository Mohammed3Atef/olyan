<template>
    <ClientOnly>
        <div class="py-20 bg-white mb-4 header">
            <div class="container mx-auto">
                <h1 class="text-white text-4xl font-bold mb-4">
                    {{ heading }}
                </h1>
                <p class="text-[#C3CFE8] mb-8 ">{{ description }}</p>
            </div>
        </div>
    </ClientOnly>
</template>

<script setup>
    defineProps({
        heading: String,
        description: String
    })
</script>

<style scoped>
    .header {
        background-image: url('/images/profile-header.png');
        background-repeat: no-repeat;
        background-size: cover;
        background-position: center;
    }

</style>