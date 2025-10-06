<script setup>
const selectedCode = ref("+966");

const showDialogChangePassword = ref(false);
const phonePassword = ref("");
const passwordStep = ref(3);
const otpPassword = ref(null);
const timerPassword = ref(30);
const showResendButtonPassword = ref(false);
const countdownIntervalPassword = ref(null);

const stopCountdownPassword = () => {
    if (countdownIntervalPassword.value) {
        clearInterval(countdownIntervalPassword.value);
        countdownIntervalPassword.value = null;
    }
};

const startCountdownPassword = () => {
    stopCountdownPassword();
    timerPassword.value = 30;
    showResendButtonPassword.value = false;
    countdownIntervalPassword.value = setInterval(() => {
        timerPassword.value--;
        if (timerPassword.value <= 0) {
            stopCountdownPassword();
            showResendButtonPassword.value = true;
        }
    }, 1000);
};

watch(passwordStep, (newStep) => {
    if (newStep === 2) {
        startCountdownPassword();
    } else {
        stopCountdownPassword();
    }
});

watch(showDialogChangePassword, (newValue) => {
    if (!newValue) {
        stopCountdownPassword();
        passwordStep.value = 3;
        timerPassword.value = 30;
        showResendButtonPassword.value = false;
        otpPassword.value = null;
        phonePassword.value = "";
    }
});

const resendCodePassword = () => {
    if (selectedCode.value && phonePassword.value) {
        startCountdownPassword();
    } else {
        passwordStep.value = 3;
    }
};

const passwordOld = ref(null);
const password = ref(null);
const passwordConform = ref(null);

const isLoading = ref(false);
const error = ref(null);
const useApiHandler = (await import("~/composables/baseUseFetch.js")).default;
const props = defineProps(["profile", "afterUpdate"]);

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
    toast.add({ severity: "error", summary: "خطأ", detail: err, life: 3000 });
};

const validatePasswords = () => {
    if (!passwordOld.value) {
        const errorMsg = "يرجى إدخال كلمة المرور القديمة";
        error.value = errorMsg;
        showError(errorMsg);
        return false;
    }
    if (!password.value) {
        const errorMsg = "يرجى إدخال كلمة المرور الجديدة";
        error.value = errorMsg;
        showError(errorMsg);
        return false;
    }
    if (!passwordConform.value) {
        const errorMsg = "يرجى تأكيد كلمة المرور الجديدة";
        error.value = errorMsg;
        showError(errorMsg);
        return false;
    }
    if (password.value !== passwordConform.value) {
        const errorMsg = "كلمة المرور الجديدة وتأكيدها غير متطابقتين";
        error.value = errorMsg;
        showError(errorMsg);
        return false;
    }
    if (password.value.length < 8) {
        const errorMsg = "يجب أن تكون كلمة المرور الجديدة 8 أحرف على الأقل";
        error.value = errorMsg;
        showError(errorMsg);
        return false;
    }
    return true;
};

const changePassword = async () => {
    if (!validatePasswords()) {
        return;
    }

    try {
        isLoading.value = true;
        error.value = null;

        const formdata = {
            password: passwordOld.value,
            new_password: password.value,
            new_password_confirmation: passwordConform.value,
        };

        const response = await useApiHandler("edit-password", "POST", formdata);

        if (response.success) {
            console.log(response);
            showDialogChangePassword.value = false;
            showSuccess("تم تغيير كلمة المرور بنجاح");

            // Reset form and error
            passwordOld.value = null;
            password.value = null;
            passwordConform.value = null;
            error.value = null;

            // Call afterUpdate callback if provided
            if (props.afterUpdate && typeof props.afterUpdate === "function") {
                await props.afterUpdate();
            }

            emit("update:visible", false);
        } else {
            const errorMsg = response.message || "فشل في تغيير كلمة المرور";
            error.value = errorMsg;
            showError(errorMsg);
        }
    } catch (err) {
        console.error("❌ Password change error:", err);
        const errorMsg = err.message || "حدث خطأ أثناء تغيير كلمة المرور";
        error.value = errorMsg;
        showError(errorMsg);
    } finally {
        isLoading.value = false;
    }
};

const emit = defineEmits(["update:visible"]);
</script>

<template>
    <!-- eslint-disable -->
    <ProfileDialog
        :heading="`${
            passwordStep === 1
                ? 'تغيير كلمة المرور'
                : passwordStep === 2
                ? 'كود التحقق من الصحة'
                : 'كلمة المرور الجديدة'
        }`"
        :description="`${
            passwordStep === 1
                ? 'ان تغيير كلمة المرور  يستلزم تاكيد الهوية اولا, اكتب رقم الجوال المسجل بالحساب ليتم إرسال الكود'
                : passwordStep === 2
                ? 'أدخل الكود المرسل للرقم ' + selectedCode + phonePassword
                : 'قم بتغيير كلمة المرور الخاصة بالحساب من الخانات التالية'
        }`"
        v-model:visible="showDialogChangePassword"
        @update:visible="showDialogChangePassword = $event"
    >
        <Toast />
        <div v-if="passwordStep === 1" class=" ">
            <PhoneNumber
                v-model:phone="phonePassword"
                v-model:selected-code="selectedCode"
            />

            <div class="flex gap-4 justify-end mt-6">
                <Button
                    class="!rounded-md py-2 px-4 hover:animate-pulse"
                    @click="passwordStep = 2"
                    >إرسال الكود</Button
                >
                <Button
                    class="!rounded-md py-2 px-4"
                    severity="secondary"
                    variant="outlined"
                    @click="
                        showDialogChangePassword = false;
                        $emit('update:visible', false);
                        passwordStep = 3;
                    "
                    >إلغاء</Button
                >
            </div>
        </div>

        <div v-if="passwordStep === 2" class=" ">
            <button
                @click="
                    () => {
                        passwordStep = 3;
                    }
                "
                class="text-[#2D4F97] text-sm hover:opacity-80 mb-4"
            >
                تعديل الرقم
            </button>
            <div dir="ltr">
                <InputOtp
                    v-model="otpPassword"
                    size="large"
                    :length="5"
                    class="mx-auto !justify-center w-fit"
                />
            </div>

            <div class="flex justify-between items-center mt-6">
                <div
                    v-if="!showResendButtonPassword"
                    class="text-sm text-gray-500"
                >
                    إعادة الإرسال بعد {{ timerPassword }} ثانية
                </div>
                <button
                    v-else
                    @click="resendCodePassword"
                    class="text-[#2D4F97] text-sm hover:opacity-80"
                >
                    إعادة إرسال الكود
                </button>

                <div class="flex gap-4 justify-end">
                    <Button
                        class="!rounded-md py-2 px-4 hover:animate-pulse"
                        @click="passwordStep = 3"
                        >تأكيد الكود</Button
                    >
                    <Button
                        class="!rounded-md py-2 px-4"
                        severity="secondary"
                        variant="outlined"
                        @click="
                            showDialogChangePassword = false;
                            $emit('update:visible', false);
                            passwordStep = 3;
                        "
                        >إلغاء</Button
                    >
                </div>
            </div>
        </div>

        <div v-if="passwordStep === 3" class=" ">
            <div class="flex flex-col gap-4">
                <Password
                    v-model="passwordOld"
                    toggleMask
                    fluid
                    :feedback="false"
                    placeholder="كلمة المرور القديمة"
                />
                <Password
                    v-model="password"
                    toggleMask
                    fluid
                    :feedback="false"
                    placeholder="كلمة المرور الجديدة"
                />
                <Password
                    v-model="passwordConform"
                    toggleMask
                    fluid
                    :feedback="false"
                    placeholder="أعد إدخال كلمة المرور الجديدة"
                />
            </div>

            <div v-if="error" class="py-2">
                <p class="text-red-600 font-arabic">{{ error }}</p>
            </div>

            <div class="flex gap-4 justify-end mt-6">
                <Button
                    class="!rounded-md py-2 px-4 hover:animate-pulse"
                    @click="changePassword"
                    :disabled="isLoading"
                >
                    <div class="" v-if="isLoading">
                        <div
                            class="inline-block h-4 w-4 animate-spin rounded-full border-4 border-solid border-current border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]"
                            style="color: #fff"
                            role="status"
                        >
                            <span
                                class="!absolute !-m-px !h-px !w-px !overflow-hidden !whitespace-nowrap !border-0 !p-0 ![clip:rect(0,0,0,0)]"
                                >Loading...</span
                            >
                        </div>
                    </div>
                    حفظ التغيير
                </Button>
                <Button
                    class="!rounded-md py-2 px-4"
                    severity="secondary"
                    variant="outlined"
                    @click="
                        showDialogChangePassword = false;
                        emit('update:visible', false);
                        passwordStep = 3;
                    "
                    >إلغاء</Button
                >
            </div>
        </div>
    </ProfileDialog>
</template>
