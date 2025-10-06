<script setup>
const props = defineProps({
    visible: {
        type: Boolean,
        default: false,
    },
    profile: {
        type: Object,
        default: () => ({}),
    },
    afterUpdate: {
        type: Function,
        default: () => {},
    },
});

const emit = defineEmits(["update:visible"]);

const showDialogChangeInvestment = ref(false);
const isSubmitting = ref(false);
const isLoadingOptions = ref(false);
const error = ref(null);

// Form fields
const selectedTypeRequest = ref([]);
const typesRequest = ref([]);

const selectedTypeServices = ref([]);
const typesServices = ref([]);

const selectedTypeActivity = ref([]);
const typesActivity = ref([]);

const commercialNumber = ref(null);
const taxNumber = ref(null);
const investmentCapital = ref(null);

// API handler and toast
const useApiHandler = (await import("~/composables/baseUseFetch.js")).default;
const toast = useToast();

const showSuccess = (message) => {
    toast.add({
        severity: "success",
        summary: "تم بنجاح",
        detail: message,
        life: 3000,
    });
};

const showError = (err) => {
    toast.add({
        severity: "error",
        summary: "خطأ",
        detail: err,
        life: 3000,
    });
};

// Load options from API
const loadOptions = async () => {
    try {
        isLoadingOptions.value = true;

        // Load all options in parallel
        const [activityResponse, requestResponse, consultingResponse] =
            await Promise.all([
                useApiHandler("activity-types", "GET"),
                useApiHandler("request-types", "GET"),
                useApiHandler("consulting-services", "GET"),
            ]);

        if (activityResponse.success) {
            typesActivity.value = activityResponse.data.data || [];
        }

        if (requestResponse.success) {
            typesRequest.value = requestResponse.data.data || [];
        }

        if (consultingResponse.success) {
            typesServices.value = consultingResponse.data.data || [];
        }
    } catch (err) {
        console.error("❌ Error loading options:", err);
        error.value = "فشل في تحميل الخيارات";
        showError("فشل في تحميل الخيارات");
    } finally {
        isLoadingOptions.value = false;
    }
};

// Initialize form with profile data
const initializeForm = () => {
    if (props.profile) {
        commercialNumber.value =
            props.profile.commercial_registration_number || null;
        taxNumber.value = props.profile.tax_number || null;
        investmentCapital.value = props.profile.investment_capital || null;

        // Set selected arrays based on profile data
        selectedTypeActivity.value =
            props.profile.activity_types?.map((type) => type.id) || [];
        selectedTypeRequest.value =
            props.profile.request_types?.map((type) => type.id) || [];
        selectedTypeServices.value =
            props.profile.consulting_services?.map((type) => type.id) || [];
    }
};

// Submit form
const submitForm = async () => {
    try {
        isSubmitting.value = true;
        error.value = null; // Clear previous errors

        const formData = {
            commercial_registration_number: commercialNumber.value,
            tax_number: taxNumber.value,
            investment_capital: investmentCapital.value,
            request_types: selectedTypeRequest.value,
            consulting_services: selectedTypeServices.value,
            activity_types: selectedTypeActivity.value,
        };

        console.log("📤 Submitting investment details:", formData);

        const response = await useApiHandler(
            "edit-investment-details",
            "PUT",
            formData
        );

        if (response.success) {
            showSuccess("تم تحديث بيانات الاستثمار بنجاح");
            emit("update:visible", false);
            if (props.afterUpdate) {
                await props.afterUpdate();
            }
        } else {
            const errorMessage =
                response.message || "فشل في تحديث بيانات الاستثمار";
            error.value = errorMessage;
            showError(errorMessage);
            throw new Error(errorMessage);
        }
    } catch (err) {
        console.error("❌ Form submission error:", err);
        const errorMessage =
            err.message || "حدث خطأ أثناء تحديث بيانات الاستثمار";
        error.value = errorMessage;
        showError(errorMessage);
    } finally {
        isSubmitting.value = false;
    }
};

// Watch for dialog visibility changes
watch(
    () => props.visible,
    async (newValue) => {
        showDialogChangeInvestment.value = newValue;
        if (newValue) {
            // Clear previous errors and load options when dialog opens
            error.value = null;
            await loadOptions();
            initializeForm();
        }
    }
);

// Watch for local dialog changes
watch(showDialogChangeInvestment, (newValue) => {
    emit("update:visible", newValue);
});
</script>

<template>
    <!-- eslint-disable -->
    <ProfileDialog
        heading="تغيير بيانات الإستثمار"
        description="قم بتغيير تغيير بيانات الإستثمار "
        v-model:visible="showDialogChangeInvestment"
        @update:visible="showDialogChangeInvestment = $event"
    >
        <div class=" ">
            <div class="flex flex-col gap-8">
                <FloatLabel>
                    <InputText
                        id="commercialNumber"
                        type="text"
                        class="custom-input w-full"
                        v-model="commercialNumber"
                        :disabled="isSubmitting"
                    />
                    <label for="commercialNumber">رقم السجل التجاري</label>
                </FloatLabel>

                <FloatLabel>
                    <InputText
                        id="investmentCapital"
                        type="text"
                        class="custom-input w-full"
                        v-model="investmentCapital"
                        :disabled="isSubmitting"
                    />
                    <label for="investmentCapital">رأس مال الاستثمار</label>
                </FloatLabel>

                <FloatLabel>
                    <MultiSelect
                        id="activityTypes"
                        v-model="selectedTypeActivity"
                        class="custom-select w-full"
                        :options="typesActivity"
                        optionLabel="name"
                        optionValue="id"
                        :loading="isLoadingOptions"
                        :disabled="isLoadingOptions"
                        appendTo="self"
                        :showToggleAll="false"
                    />
                    <label for="activityTypes">أنواع النشاط المهتم بها</label>
                </FloatLabel>

                <FloatLabel>
                    <InputText
                        id="taxNumber"
                        type="text"
                        class="custom-input w-full"
                        v-model="taxNumber"
                        :disabled="isSubmitting"
                    />
                    <label for="taxNumber">رقم السجل الضريبي</label>
                </FloatLabel>

                <!-- <FloatLabel>
                    <MultiSelect
                        id="requestTypes"
                        v-model="selectedTypeRequest"
                        class="custom-select w-full"
                        :options="typesRequest"
                        optionLabel="name"
                        optionValue="id"
                        :loading="isLoadingOptions"
                        :disabled="isLoadingOptions"
                        appendTo="self"
                        :showToggleAll="false"
                    />
                    <label for="requestTypes">نوع الطلب</label>
                </FloatLabel>

                <FloatLabel>
                    <MultiSelect
                        id="consultingServices"
                        v-model="selectedTypeServices"
                        class="custom-select w-full"
                        :options="typesServices"
                        optionLabel="name"
                        optionValue="id"
                        :loading="isLoadingOptions"
                        :disabled="isLoadingOptions"
                        appendTo="self"
                        :showToggleAll="false"
                    />
                    <label for="consultingServices">الخدمات الإستشارية</label>
                </FloatLabel> -->
            </div>

            <!-- Error Display -->
            <div
                v-if="error"
                class="mt-4 p-3 bg-red-50 border border-red-200 rounded-md"
            >
                <div class="flex items-center">
                    <Icon
                        name="material-symbols:error-outline"
                        class="text-red-500 ml-2"
                        size="20"
                    />
                    <p class="text-red-700 text-sm font-medium">{{ error }}</p>
                </div>
            </div>

            <div class="flex gap-4 justify-end mt-6">
                <Button
                    class="!rounded-md py-2 px-4 hover:animate-pulse"
                    @click="submitForm"
                    :loading="isSubmitting"
                    :disabled="isSubmitting || isLoadingOptions"
                    >حفظ التغيير</Button
                >
                <Button
                    class="!rounded-md py-2 px-4"
                    severity="secondary"
                    variant="outlined"
                    @click="
                        showDialogChangeInvestment = false;
                        emit('update:visible', false);
                    "
                    :disabled="isSubmitting"
                    >إلغاء</Button
                >
            </div>
        </div>
    </ProfileDialog>
</template>
<style>
.custom-select .p-placeholder,
.custom-input::placeholder {
    color: #707c94 !important;
}

.custom-select .p-multiselect-label {
    color: #707c94 !important;
}

.custom-select .p-multiselect-label.p-placeholder {
    color: #707c94 !important;
}

.custom-upload .p-fileupload {
    display: none !important;
}

/* FloatLabel styling for better Arabic support */
.p-float-label label {
    color: #707c94 !important;
    font-weight: 500;
    transition: all 0.2s ease;
}

.p-float-label:has(.p-focus) label,
.p-float-label:has(.p-filled) label {
    color: #3b67c4 !important;
    font-weight: 600;
}

/* Ensure proper spacing for Arabic text */
.p-float-label {
    margin-bottom: 0.5rem;
}

/* Custom styling for MultiSelect with FloatLabel */
.p-float-label .p-multiselect {
    width: 100%;
}

.p-float-label .p-multiselect .p-multiselect-label {
    padding-top: 1rem;
    padding-bottom: 1rem;
}

/* Error display styling */
.error-display {
    background-color: #fef2f2;
    border: 1px solid #fecaca;
    border-radius: 0.375rem;
    padding: 0.75rem;
    margin-top: 1rem;
}

.error-display .error-icon {
    color: #ef4444;
    margin-left: 0.5rem;
    flex-shrink: 0;
}

.error-display .error-text {
    color: #b91c1c;
    font-size: 0.875rem;
    font-weight: 500;
    line-height: 1.25rem;
}
</style>
