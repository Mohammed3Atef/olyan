<template>
    <div>
        <Card
            class="shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 h-full"
        >
            <!-- Image Section -->
            <template #header>
                <div class="relative">
                    <img
                        :src="card.image"
                        :alt="card.title"
                        class="w-full h-64 object-cover rounded-t-lg"
                    />
                    <!-- Category Badge -->
                </div>
            </template>

            <!-- Content Section -->
            <template #content>
                <div class="space-y-4">
                    <h3
                        class="text-xl font-bold text-[#2D4F97] leading-tight text-start flex justify-between items-center"
                    >
                        {{ card.title }}
                        <button @click="toggle">
                            <Icon
                                name="humbleicons:dots-vertical"
                                class="w-5 h-5 text-[#2D4F97] hover:text-theme-primary"
                            />
                        </button>
                        <TieredMenu
                            ref="menu"
                            id="overlay_tmenu"
                            :model="items"
                            popup
                        >
                            <template #item="{ item }">
                                <button
                                    @click="
                                        () => {
                                            if (item.name === 'view') {
                                                navigateTo(
                                                    localePath(
                                                        `/profile/opportunities/${card.id}`
                                                    )
                                                );
                                            } else if (item.name === 'edit') {
                                                navigateTo(
                                                    localePath(
                                                        `/profile/opportunities/${card.id}/edit`
                                                    )
                                                );
                                            } else if (item.name === 'delete') {
                                                openDelete();
                                            }
                                        }
                                    "
                                    :class="`p-1 flex items-center gap-2 w-full ${
                                        item.name === 'delete'
                                            ? 'text-[#972D4D] hover:text-theme-primary'
                                            : 'text-[#2D4F97] hover:text-theme-primary'
                                    }`"
                                >
                                    <Icon
                                        v-if="item.name === 'view'"
                                        name="bi:eye-fill"
                                        class="w-5 h-5 y"
                                    />
                                    <Icon
                                        v-if="item.name === 'edit'"
                                        name="bi:pencil-fill"
                                        class="w-5 h-5 y"
                                    />
                                    <Icon
                                        v-if="item.name === 'delete'"
                                        name="bi:trash-fill"
                                        class="w-5 h-5 y"
                                    />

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
        <!-- eslint-disable -->
        <Dialog
            v-model:visible="deleteOpportunity"
            modal
            class="custom-dialog md:min-w-[600px] min-w-[80vh] !p-0"
        >
            <h3 class="text-red-500 text-xl">
                هل انت متاكد من رغبتك في حذف هذه ال{{ itemType }}؟
            </h3>
            <div class="flex justify-end gap-2 mt-10">
                <Button
                    class="py-1 rounded-lg !text-lg"
                    type="button"
                    severity="danger"
                    :loading="isDeleting"
                    :disabled="isDeleting"
                    @click="confirmDelete"
                    >نعم اريد الحذف</Button
                >
                <Button
                    class="py-1 rounded-lg !text-lg"
                    type="button"
                    :disabled="isDeleting"
                    @click="cancelDelete"
                    >الرجوع</Button
                >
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
            return card.title && card.description && card.image;
        },
    },
});

// Emits
const emit = defineEmits(["deleted"]);

const localePath = useLocalePath();
const toast = useToast();
const useApiHandler = (await import("~/composables/baseUseFetch.js")).default;

const menu = ref();

const toggle = (event) => {
    menu.value.toggle(event);
};

const openDelete = () => {
    deleteOpportunity.value = true;
};

const deleteOpportunity = ref(false);
const isDeleting = ref(false);

// Dynamic text based on type
const itemType = computed(() => {
    const type = props.card.category || props.card.type;
    if (type == 2 || type === "2") {
        return "اعلان";
    }
    return "فرصة";
});

// Dynamic menu items based on type
const items = computed(() => [
    {
        label: `عرض ال${itemType.value}`,
        name: "view",
    },
    {
        label: `تعديل ال${itemType.value}`,
        name: "edit",
    },
    {
        separator: true,
    },
    {
        label: `حذف ال${itemType.value}`,
        name: "delete",
    },
]);

// Delete opportunity function
const confirmDelete = async () => {
    try {
        isDeleting.value = true;

        const response = await useApiHandler(
            `chances/${props.card.id}`,
            "DELETE"
        );

        if (response.success) {
            // Show success toast
            toast.add({
                severity: "success",
                summary: "تم بنجاح",
                detail: `تم حذف ال${itemType.value} بنجاح`,
                life: 3000,
            });

            // Close dialog
            deleteOpportunity.value = false;

            // Emit deleted event to parent component
            emit("deleted", props.card.id);
        } else {
            // Show error toast
            toast.add({
                severity: "error",
                summary: "خطأ",
                detail: response.message || `فشل في حذف ال${itemType.value}`,
                life: 3000,
            });
        }
    } catch (error) {
        console.error("Error deleting opportunity:", error);
        toast.add({
            severity: "error",
            summary: "خطأ",
            detail: "حدث خطأ غير متوقع",
            life: 3000,
        });
    } finally {
        isDeleting.value = false;
    }
};

const cancelDelete = () => {
    deleteOpportunity.value = false;
};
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
    font-family: "AbdElRadyPro", "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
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
