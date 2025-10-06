<template>
    <div class="px-3">
        <Card
            class="relative rounded-2xl transition-all duration-300 group cursor-pointer"
            @click="handleCardClick"
        >
            <template #header>
                <div class="relative h-96 overflow-hidden">
                    <img
                        :src="investment?.image || '/imgs/frame.png'"
                        :alt="investment?.title"
                        class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110 rounded-2xl"
                    />

                    <!-- Category Badge -->
                    <div
                        v-if="investment?.category"
                        class="absolute top-4 left-0 bg-[#F1922F] text-white px-3 py-2 rounded-r-md text-xs font-medium"
                    >
                        {{ investment?.category }}
                    </div>

                    <!-- Dark Overlay with Stats - Show on Hover Only for ALL cards -->
                    <div
                        class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent flex flex-col items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    >
                        <!-- <div class="text-center space-y-3">
                            <div class="flex items-center justify-center mb-4">
                                <NuxtImg
                                    src="/imgs/watch.png"
                                    alt="Watch"
                                    class="w-6 h-6"
                                />
                            </div>
                            <p class="text-sm font-medium">{{ t("opportunities.viewMore") }}</p>
                            <div class="flex items-center justify-center mb-4">
                                <NuxtImg
                                    src="/imgs/share.png"
                                    alt="Share"
                                    class="w-6 h-6"
                                />
                            </div>
                            <p class="text-sm font-medium">
                                {{ investment?.shares || 0 }} {{ t("opportunities.shares") }}
                            </p>
                            <div class="flex items-center justify-center mb-4">
                                <NuxtImg
                                    src="/imgs/love.png"
                                    alt="love"
                                    class="w-6 h-6"
                                />
                            </div>
                            <p class="text-sm font-medium">
                                {{ investment?.likes || 0 }} {{ t("opportunities.likes") }}
                            </p>
                        </div> -->
                    </div>
                </div>
            </template>

            <template #content>
                <div
                    class="flex justify-between sm:gap-4 gap-2 sm:items-center mb-4 sm:flex-row flex-col"
                >
                    <h3
                        class="text-lg font-bold text-[#2D4F97] flex-1 line-clamp-2"
                    >
                        {{ investment?.title }}
                    </h3>
                    <div
                        v-if="investment?.price"
                        class="text-2xl text-[#2D9771] font-bold whitespace-nowrap"
                    >
                        {{ formatPrice(investment?.price) }} <sub>{{ t("investmentDetails.currency") }}</sub>
                    </div>
                </div>
                <p class="text-[#626C80] text-sm mb-2 line-clamp-2">
                    {{ investment?.description }}
                </p>
                <div class="text-[#626C80] text-xs">
                    <span v-if="investment?.request_types_name">{{
                        investment?.request_types_name
                    }}</span>
                    <span v-if="investment?.country">
                        • {{ investment?.country }}</span
                    >
                    <span v-if="investment?.profit_percentage">
                        • {{ t("opportunities.profits") }} {{ investment?.profit_percentage }}%</span
                    >
                </div>
            </template>
        </Card>
    </div>
</template>

<script setup>
const props = defineProps({
    investment: {
        type: Object,
        required: true,
    },
});

const emit = defineEmits(["cardClick"]);

const localePath = useLocalePath();
const { t } = useI18n();

const handleCardClick = () => {
    emit("cardClick", props.investment);
};

// Format price with thousands separator
const formatPrice = (price) => {
    if (!price) return "0";
    return new Intl.NumberFormat("ar-SA").format(price);
};
</script>

<style scoped></style>
