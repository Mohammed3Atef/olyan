<script setup>
    const showDialogChangeName = ref(false)
    const isLoading = ref(false)
    const error = ref(null)
    const useApiHandler = (await import('~/composables/baseUseFetch.js')).default
    const authStore = useUserAuth()
    const { t } = useI18n()

    defineEmits(['update:visible']);
    const props = defineProps(['profile', 'afterUpdate'])

    const nameArArray = props?.profile?.name_ar?.split(" ")
    const nameEnArray = props?.profile?.name_en?.split(" ")

    const nameArFirst = ref(nameArArray[0]?.trim() || null)
    const nameArLast = ref(nameArArray?.slice(1).join(" ")?.trim() || null)
    const nameEnFirst = ref(nameEnArray[0]?.trim() || null)
    const nameEnLast = ref(nameEnArray?.slice(1).join(" ")?.trim() || null)

    const toast = useToast();

    const showSuccess = () => {
        toast.add({ severity: 'success', summary: t('common.success'), detail: t('profile.nameUpdatedSuccessfully'), life: 3000 });
    };

    const showError = (err) => {
        toast.add({ severity: 'error', summary: t('common.error'), detail: err, life: 3000 });
    };

    const save = async () => {
        try {
            isLoading.value = true
            error.value = null
            const formdata = {
                ...props?.profile,
                name_ar: `${nameArFirst.value + ' ' || ''}${nameArLast.value || ''}`,
                name_en: `${nameEnFirst.value + ' ' || ''}${nameEnLast.value || ''}`,
                country_id: props?.profile?.country?.id,
                city_id: props?.profile?.city?.id,
                avatar: null,
                'activity_types': null,
                'consulting_services': null,
                'request_types': null,
                country: null,
                city: null,
                name: null,
                // Remove commercial_registration if it's a URL string (not a file)
                commercial_registration: undefined
            }
            const response = await useApiHandler('edit-user', 'POST', formdata)
            if (response.success) {
                console.log(response);
                
                // Update navbar immediately with new name
                const newNameAr = `${nameArFirst.value + ' ' || ''}${nameArLast.value || ''}`.trim()
                const newNameEn = `${nameEnFirst.value + ' ' || ''}${nameEnLast.value || ''}`.trim()
                
                // Update auth store with new names
                if (authStore.userData) {
                    authStore.userData.name_ar = newNameAr
                    authStore.userData.name_en = newNameEn
                    // Also update the main name field for backward compatibility
                    authStore.userData.name = newNameAr
                    
                    // Persist the updated user data
                    authStore.setAuthedUserData(authStore.userData)
                }
                
                showDialogChangeName.value = false
                // $emit('update:visible', false)
                await props?.afterUpdate()
                showSuccess()
            } else {
                error.value = response.message
                throw new Error(response.message || t('profile.failedToSendMessage'))
            }
        } catch (err) {
            console.error('❌ Form submission error:', err)
            showError(err.message)
        } finally {
            isLoading.value = false
        }
    };

</script>

<template>
    <ProfileDialog :heading="t('profile.changeName')" :description="t('profile.changeNameDescription')" v-model="showDialogChangeName"
        @update:visible="showDialogChangeName = $event">
        <div class=" ">
            <Toast />
            <div class="flex flex-col gap-2 mb-6">
                <h3 class="text-black font-bold ">{{ t('profile.arabicName') }}</h3>
                <InputText type="text" class="custom-input" v-model="nameArFirst" :placeholder="t('profile.firstName')" />
                <InputText type="text" class="custom-input" v-model="nameArLast" :placeholder="t('profile.lastName')" />
            </div>
            <div class="flex flex-col gap-2">
                <h3 class="text-black font-bold">{{ t('profile.englishName') }}</h3>
                <InputText type="text" class="custom-input" v-model="nameEnFirst" placeholder="First name" />
                <InputText type="text" class="custom-input" v-model="nameEnLast" placeholder="Last Name" />
            </div>
            <div v-if="error" class="py-2">
                <p class="text-red-600 font-arabic">{{ error }}</p>
            </div>
            <div class="flex gap-4 justify-end mt-6">
                <Button class=" !rounded-md py-2 px-4 hover:animate-pulse" @click="save" :disabled="isLoading">
                    <div class="" v-if="isLoading">
                        <div class="inline-block h-4 w-4 animate-spin rounded-full border-4 border-solid border-current border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]"
                            style="color: #fff;" role="status">
                            <span
                                class="!absolute !-m-px !h-px !w-px !overflow-hidden !whitespace-nowrap !border-0 !p-0 ![clip:rect(0,0,0,0)]">Loading...</span>
                        </div>
                    </div> {{ t('profile.saveChanges') }}
                </Button>
                <Button class=" !rounded-md py-2 px-4" severity="secondary" variant="outlined"
                    @click="showDialogChangeName = false; $emit('update:visible', false)">{{ t('profile.cancel') }}</Button>
            </div>
        </div>
    </ProfileDialog>
</template>
