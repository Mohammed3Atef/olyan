<template>
    <ClientOnly>
        <div
            class="p-6 bg-white shadow-xl mb-4 rounded-lg flex justify-between gap-6 lg:items-center lg:flex-row flex-col"
        >
            <div>
                <div class="flex gap-2 items-center mb-4">
                    <img
                        :src="req.image"
                        :alt="req.name"
                        class="w-[48px] h-[48px] rounded-full object-cover"
                    />
                    <div class="flex gap-6 items-center">
                        <h2 class="text-xl font-semibold">{{ req.name }}</h2>
                        <Tag
                            :severity="
                                req.status === 'rejected'
                                    ? 'danger'
                                    : req.status === 'accepted'
                                    ? 'success'
                                    : 'warn'
                            "
                            class="!px-3 !text-xs"
                            rounded
                        >
                            {{
                                req.status === "rejected"
                                    ? t("requests.rejected")
                                    : req.status === "accepted"
                                    ? t("requests.accepted")
                                    : t("requests.pending")
                            }}</Tag
                        >
                    </div>
                </div>
                <div
                    class="flex sm:gap-6 gap-2 sm:items-center sm:flex-row flex-col"
                >
                    <p class="flex gap-2 items-center">
                        <Icon name="bi:envelope" class="w-4 h-4" />
                        {{ req.email }}
                    </p>
                    <p class="flex gap-2 items-center">
                        <Icon name="bi:telephone" class="w-4 h-4" />
                        <span class="dir-number">
                            {{ req.phone }}
                        </span>
                    </p>
                </div>

                <!-- Additional info from API -->
                <div v-if="req.chance" class="mt-3 text-sm text-gray-600">
                    <p><strong>{{ t("requests.opportunity") }}</strong> {{ req.chance.name }}</p>
                    <p v-if="req.chance.description">
                        <strong>{{ t("requests.description") }}</strong> {{ req.chance.description }}
                    </p>
                </div>

                <div v-if="req.message" class="mt-3 text-sm text-gray-600">
                    <p><strong>{{ t("requests.message") }}</strong> {{ req.message }}</p>
                </div>
            </div>

            <!-- Action buttons for pending requests -->
            <div
                v-if="req?.status === 'pending'"
                class="flex gap-4 lg:*:w-fit *:w-full"
            >
                <Button
                    class="py-1 px-8 rounded-lg text-lg font-bold bg-theme-primary text-white"
                    @click="handleAccept"
                    :loading="loading"
                    :disabled="loading"
                >
                    {{ t("requests.accept") }}
                </Button>
                <Button
                    class="py-1 px-8 rounded-lg text-lg font-bold"
                    @click="handleRefuse"
                    variant="outlined"
                    :loading="loading"
                    :disabled="loading"
                >
                    {{ t("requests.reject") }}
                </Button>
            </div>

            <!-- Chat button for accepted requests -->
            <div v-if="req?.status === 'accepted'" class="flex gap-4">
                <NuxtLink
                    :to="
                        localePath(
                            `/contact-requests/chat?userId=${
                                req.user?.id
                            }&userName=${encodeURIComponent(
                                req.name
                            )}&userImage=${encodeURIComponent(req.image)}`
                        )
                    "
                    class="py-1 px-20 rounded-lg text-lg bg-theme-primary text-white font-bold lg:w-fit w-full text-center"
                >
                    {{ t("requests.chat") }}
                </NuxtLink>
            </div>

            <!-- No actions for rejected requests -->
            <div v-if="req?.status === 'rejected'" class="flex gap-4">
                <div
                    class="py-1 px-8 rounded-lg text-lg text-gray-500 font-bold"
                >
                    {{ t("requests.rejected") }}
                </div>
            </div>
        </div>
    </ClientOnly>
</template>

<script setup>
const props = defineProps(["req", "loading"]);
const emit = defineEmits(["accept", "refuse"]);

const localePath = useLocalePath();
const { t } = useI18n();

const handleAccept = () => {
    emit("accept", props.req.id);
};

const handleRefuse = () => {
    emit("refuse", props.req.id);
};
</script>

<style scoped>
.dir-number {
    direction: ltr;
    border: 0px !important;
}
</style>
