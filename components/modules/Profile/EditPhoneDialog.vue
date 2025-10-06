<script setup>
    const selectedCode = ref('+966');
    const props = defineProps(['profile', 'afterUpdate'])

    const showDialogChangePhone = ref(false)
    const phone = ref(props?.profile?.phone);
    const phoneStep = ref(3)
    const otpPhone = ref(null)
    const timer = ref(30);
    const showResendButton = ref(false);
    const countdownInterval = ref(null);

    const isLoading = ref(false)
    const error = ref(null)
    const useApiHandler = (await import('~/composables/baseUseFetch.js')).default

    const toast = useToast();

    const showSuccess = (message) => {
        toast.add({ severity: 'success', summary: 'تم بنجاح', detail: message, life: 3000 });
    };

    const showError = (err) => {
        toast.add({ severity: 'error', summary: 'خطأ', detail: err, life: 3000 });
    };

    const showInfo = (message) => {
        toast.add({ severity: 'info', summary: 'معلومات', detail: message, life: 3000 });
    };


    const sendOTP = async () => {
        try {
            isLoading.value = true
            error.value = null
            const formdata = {
                phone: phone.value
            }
            const response = await useApiHandler('edit-phone', 'POST', formdata)
            if (response.success) {
                console.log(response);
                phoneStep.value = 2
                showInfo('تم إرسال كود التحقق بنجاح إلى رقم الجوال')
                // await props?.afterUpdate()
            } else {
                error.value = response.message
                showError(response.message || 'فشل في إرسال كود التحقق')
                throw new Error(response.message || 'فشل في إرسال الرسالة')
            }
        } catch (err) {
            console.error('❌ Form submission error:', err)
            if (!error.value) {
                showError(err.message || 'حدث خطأ أثناء إرسال كود التحقق')
            }
        } finally {
            isLoading.value = false
        }
    };

    const verifyOTP = async () => {
        try {
            isLoading.value = true
            error.value = null
            const formdata = {
                phone: phone.value,
                otp: otpPhone.value,
                
            }
            const response = await useApiHandler('verify-new-phone', 'POST', formdata)
            if (response.success) {
                console.log(response);
                // phoneStep.value = 2
                await props?.afterUpdate()
                showDialogChangePhone.value = false
                showSuccess('تم تحديث رقم الجوال بنجاح')
                emit('update:visible', false);
            } else {
                error.value = response.message
                showError(response.message || 'كود التحقق غير صحيح، يرجى المحاولة مرة أخرى')
                throw new Error(response.message || 'فشل في إرسال الرسالة')
            }
        } catch (err) {
            console.error('❌ Form submission error:', err)
            if (!error.value) {
                showError(err.message || 'حدث خطأ أثناء التحقق من الكود')
            }
        } finally {
            isLoading.value = false
        }
    };

    const stopCountdown = () => {
        if (countdownInterval.value) {
            clearInterval(countdownInterval.value);
            countdownInterval.value = null;
        }
    };

    const startCountdown = () => {
        stopCountdown();
        timer.value = 30;
        showResendButton.value = false;
        countdownInterval.value = setInterval(() => {
            timer.value--;
            if (timer.value <= 0) {
                stopCountdown();
                showResendButton.value = true;
            }
        }, 1000);
    };
    watch(phoneStep, (newStep) => {
        if (newStep === 2) {
            startCountdown();
            // showInfo('يرجى إدخال كود التحقق المرسل إلى رقم الجوال')
        } else {
            stopCountdown();
        }
    });

    watch(showDialogChangePhone, (newValue) => {
        if (!newValue) {
            stopCountdown();
            phoneStep.value = 3;
            timer.value = 30;
            showResendButton.value = false;
            otpPhone.value = null;
            phone.value = '';
        }
    });
    const resendCode = () => {
        if (selectedCode.value && phone.value) {
            // showInfo('جاري إعادة إرسال كود التحقق...')
            sendOTP()
            startCountdown();
        } else {
            phoneStep.value = 3;
        }
    };

    const emit = defineEmits(['update:visible']);
</script>

<template>
    <ProfileDialog
    :heading="`${phoneStep === 1 ? 'تغيير رقم الجوال' : phoneStep === 2 ? 'كود التحقق من الصحة' : 'رقم الجوال الجديد'}`"
    :description="`${phoneStep === 1 ? 'تغيير رقم الجوالان تغيير رقم الجوال يستلزم تاكيد الهوية اولا, اكتب رقم الجوال المسجل بالحساب ليتم إرسال الكود' : phoneStep === 2 ? 'أدخل الكود المرسل للرقم ' + phone : 'قم بالتغيير لرقم الجوال الجديد'}`"
    :visible="showDialogChangePhone" @update:visible="showDialogChangePhone = $event">
    <Toast />
    <div v-if="phoneStep === 1" class=" ">
            <PhoneNumber :phone="phone" @update:phone="phone = $event" :selected-code="selectedCode"
                @update:selected-code="selectedCode = $event" />

            <div v-if="error" class="py-2">
                <p class="text-red-600 font-arabic">{{ error }}</p>
            </div>
            <div class="flex gap-4 justify-end mt-6">
                <Button class=" !rounded-md py-2 px-4 hover:animate-pulse" @click="sendOTP">إرسال
                    الكود</Button>
                <Button class=" !rounded-md py-2 px-4" severity="secondary" variant="outlined"
                    @click="showDialogChangePhone = false; $emit('update:visible', false); phoneStep = 3">إلغاء</Button>
            </div>
        </div>

        <div v-if="phoneStep === 2" class=" ">
            <button @click="() => {
                phoneStep = 1
            }" class="text-[#2D4F97] text-sm hover:opacity-80 mb-4">تعديل
                الرقم</button>
            <div dir="ltr">
                <InputOtp v-model="otpPhone" size="large" :length="4" class="mx-auto !justify-center w-fit" />
            </div>
            <div v-if="error" class="py-2">
                <p class="text-red-600 font-arabic">{{ error }}</p>
            </div>
            <div class="flex justify-between items-center mt-6">
                <div v-if="!showResendButton" class="text-sm text-gray-500">
                    إعادة الإرسال بعد {{ timer }} ثانية
                </div>
                <button v-else @click="resendCode" class="text-[#2D4F97] text-sm hover:opacity-80">إعادة إرسال
                    الكود</button>

                <div class="flex gap-4 justify-end ">
                    <Button class=" !rounded-md py-2 px-4 hover:animate-pulse" @click="verifyOTP" :disabled="isLoading">
                        <div class="" v-if="isLoading">
                            <div class="inline-block h-4 w-4 animate-spin rounded-full border-4 border-solid border-current border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]"
                                style="color: #fff;" role="status">
                                <span
                                    class="!absolute !-m-px !h-px !w-px !overflow-hidden !whitespace-nowrap !border-0 !p-0 ![clip:rect(0,0,0,0)]">Loading...</span>
                            </div>
                        </div>تأكيد
                        الكود
                    </Button>
                    <Button class=" !rounded-md py-2 px-4" severity="secondary" variant="outlined"
                        @click="showDialogChangePhone = false; $emit('update:visible', false); phoneStep = 3">إلغاء</Button>
                </div>
            </div>
        </div>

        <div v-if="phoneStep === 3" class=" ">
            <PhoneNumber :phone="phone" @update:phone="phone = $event" :selected-code="selectedCode"
                @update:selected-code="selectedCode = $event" />
            <div v-if="error" class="py-2">
                <p class="text-red-600 font-arabic">{{ error }}</p>
            </div>
            <div class="flex gap-4 justify-end mt-6">
                <Button class=" !rounded-md py-2 px-4 hover:animate-pulse" @click="sendOTP" :disabled="isLoading">
                    <div class="" v-if="isLoading">
                        <div class="inline-block h-4 w-4 animate-spin rounded-full border-4 border-solid border-current border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]"
                            style="color: #fff;" role="status">
                            <span
                                class="!absolute !-m-px !h-px !w-px !overflow-hidden !whitespace-nowrap !border-0 !p-0 ![clip:rect(0,0,0,0)]">Loading...</span>
                        </div>
                    </div>إرسال
                    الكود
                </Button>
                <Button class=" !rounded-md py-2 px-4" severity="secondary" variant="outlined"
                    @click="showDialogChangePhone = false; $emit('update:visible', false); phoneStep = 3">إلغاء</Button>
            </div>
        </div>
        </ProfileDialog>
</template>
