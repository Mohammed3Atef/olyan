<script setup>
    const selectedCountry = ref(null);
    const countries = ref();

    const selectedCity = ref(null);
    const cities = ref([]);

    const emits = defineEmits(['update:visible']);

    const isLoading = ref(false)
    const error = ref(null)
    const useApiHandler = (await import('~/composables/baseUseFetch.js')).default

    const toast = useToast();
    const { t } = useI18n()

    const showSuccess = (message) => {
        toast.add({ severity: 'success', summary: t('common.success'), detail: message, life: 3000 });
    };

    const showError = (err) => {
        toast.add({ severity: 'error', summary: t('common.error'), detail: err, life: 3000 });
    };

    const props = defineProps(['profile', 'afterUpdate', 'visible'])

    // Watch the visible prop from parent instead of local variable
    watch(() => props.visible, async (newVal) => {
        console.log('Dialog state:', newVal)
        console.log('Profile data:', props.profile)
        console.log('Profile structure:', JSON.stringify(props.profile, null, 2))

        if (newVal) {
            try {
                isLoading.value = true
                error.value = null
                console.log('📥 Fetching countries...')

                // Fetch countries list
                const countriesResponse = await useApiHandler('countries', 'GET')
                if (countriesResponse.success) {
                    countries.value = countriesResponse.data.data.map(item => ({
                        name: item.name,
                        value: item.id
                    }))

                    // Set the user's current country if available in profile
                    // Check different possible structures for country data
                    let currentCountryId = null
                    let currentCityId = null

                    if (props.profile) {
                        // Try different possible country ID locations
                        if (props.profile.country_id) {
                            currentCountryId = props.profile.country_id
                        } else if (props.profile.country && props.profile.country.id) {
                            currentCountryId = props.profile.country.id
                        }

                        // Try different possible city ID locations
                        if (props.profile.city_id) {
                            currentCityId = props.profile.city_id
                            console.log('🏙️ Found city_id in profile:', currentCityId)
                        } else if (props.profile.city && props.profile.city.id) {
                            currentCityId = props.profile.city.id
                            console.log('🏙️ Found city.id in profile:', currentCityId)
                        } else {
                            console.log('🏙️ No city ID found in profile. Available keys:', Object.keys(props.profile))
                        }

                        if (currentCountryId) {
                            selectedCountry.value = currentCountryId
                            console.log('✅ Set current country:', currentCountryId)

                            // Fetch cities for the current country and set current city
                            if (currentCityId) {
                                await fetchCitiesForCountry(currentCountryId, currentCityId)
                            } else {
                                await fetchCitiesForCountry(currentCountryId)
                            }
                        } else {
                            console.log('⚠️ No country ID found in profile')
                        }
                    }
                } else {
                    console.error('❌ Failed to fetch countries:', countriesResponse.message)
                    error.value = countriesResponse.message
                    showError(countriesResponse.message || t('profile.failedToLoadCountries'))
                }
            } catch (err) {
                error.value = err
                showError(t('profile.errorLoadingCountries'))
                console.error('❌ Error while fetching countries:', err)
            } finally {
                isLoading.value = false
            }
        }
    })

    // Watch for country selection changes to fetch cities
    watch(selectedCountry, async (newCountryId, oldCountryId) => {
        if (newCountryId) {
            // If country changed (not initial load), clear city selection
            if (oldCountryId && oldCountryId !== newCountryId) {
                selectedCity.value = null
                console.log('🔄 Country changed, clearing city selection')
            }
            await fetchCitiesForCountry(newCountryId)
        } else {
            cities.value = []
            selectedCity.value = null
        }
    })

    // Watch for profile changes to handle late-loading profile data
    watch(() => props.profile, async (newProfile) => {
        if (newProfile && props.visible) {
            console.log('👤 Profile data updated while dialog is open:', newProfile)

            // Extract city ID from updated profile
            let currentCityId = null
            if (newProfile.city_id) {
                currentCityId = newProfile.city_id
                console.log('🏙️ Updated city_id from profile:', currentCityId)
            } else if (newProfile.city && newProfile.city.id) {
                currentCityId = newProfile.city.id
                console.log('🏙️ Updated city.id from profile:', currentCityId)
            }

            // If we have a selected country and a city ID, try to set the city
            if (selectedCountry.value && currentCityId && cities.value.length > 0) {

                const cityExists = cities.value.find(city => city.value === currentCityId)
                if (cityExists && selectedCity.value !== currentCityId) {
                    selectedCity.value = currentCityId
                    console.log('✅ Updated selected city from profile change:', currentCityId)
                }
            }
        }
    }, { deep: true })

    // Function to fetch cities for a specific country
    const fetchCitiesForCountry = async (countryId, setDefaultCity = null) => {
        try {
            console.log('📥 Fetching cities for country:', countryId)

            const citiesResponse = await useApiHandler(`cities?country_id=${countryId}`, 'GET')
            if (citiesResponse.success) {
                cities.value = citiesResponse.data.data.map(item => ({
                    name: item.name,
                    value: item.id
                }))

                console.log('✅ Cities fetched successfully:', cities.value.length)

                // Only set default city on initial load (when setDefaultCity is provided)
                if (setDefaultCity) {
                    console.log('🔍 Looking for default city ID:', setDefaultCity)
                    const cityExists = cities.value.find(city => city.value === setDefaultCity)
                    if (cityExists) {
                        await nextTick()
                        selectedCity.value = setDefaultCity
                        console.log('✅ Set default city:', setDefaultCity)
                    } else {
                        console.log('⚠️ Default city not found in fetched cities:', setDefaultCity)
                    }
                }
                // If no setDefaultCity provided, don't change selectedCity (keep it null if country changed)
            } else {
                console.error('❌ Failed to fetch cities:', citiesResponse.message)
                cities.value = []
                selectedCity.value = null
            }
        } catch (err) {
            console.error('❌ Error while fetching cities:', err)
            cities.value = []
            selectedCity.value = null
        }
    }

    const saveCountryChange = async () => {
        if (!selectedCountry.value) {
            error.value = t('profile.pleaseSelectCountry')
            return
        }

        try {
            isLoading.value = true
            error.value = null
            console.log('💾 Saving location change...', {
                country: selectedCountry.value,
                city: selectedCity.value
            })

            const updateResponse = await useApiHandler('edit-user', 'POST', {
                ...props?.profile,
                country_id: selectedCountry.value,
                city_id: selectedCity.value || null,
                avatar: null,
                'activity_types': null,
                'consulting_services': null,
                'request_types': null,
                country: null,
                city: null,
                // Remove commercial_registration if it's a URL string (not a file)
                commercial_registration: undefined
            })

            if (updateResponse.success) {
                console.log('✅ Location updated successfully')
                emits('update:visible', false)
                showSuccess(t('profile.locationUpdatedSuccessfully'))

                // Call afterUpdate callback if provided
                if (props.afterUpdate && typeof props.afterUpdate === 'function') {
                    props.afterUpdate()
                }
            } else {
                console.error('❌ Failed to update location:', updateResponse.message)
                error.value = updateResponse.message || t('profile.failedToUpdateLocation')
                showError(error.value)
            }
        } catch (err) {
            error.value = t('profile.errorUpdatingLocation')
            showError(error.value)
            console.error('❌ Error while updating location:', err)
        } finally {
            isLoading.value = false
        }
    }
</script>

<template>
    <div>
        <Toast />
        <ProfileDialog :heading="t('profile.changeLocation')"
            :description="t('profile.changeLocationDescription')"
            :visible="visible" @update:visible="$emit('update:visible', $event)">
            <div>
                <Select v-model="selectedCountry" :options="countries" optionLabel="name" optionValue="value"
                    :placeholder="t('profile.selectCountry')" class="w-full mb-6" :pt="{
                        // dropdown: {
                        //     style: {
                        //         display: 'none'
                        //     }
                        // },
                    }" appendTo="self" />

                <Select v-model="selectedCity" :options="cities" optionLabel="name" optionValue="value"
                    :placeholder="t('profile.selectCity')" class="w-full mb-6" :disabled="!selectedCountry || cities.length === 0" appendTo="self" />

                <!-- <Listbox v-model="selectedCountry" :options="countries" optionLabel="name" optionValue="value"
                class="w-full custom-listbox" /> -->
                <div v-if="error" class="py-2">
                    <p class="text-red-600 font-arabic">{{ error }}</p>
                </div>
                <div class="flex gap-4 justify-end mt-6">
                    <Button class=" !rounded-md py-2 px-4 hover:animate-pulse" @click="saveCountryChange"
                        :disabled="isLoading || !selectedCountry">
                        <div class="" v-if="isLoading">
                            <div class="inline-block h-4 w-4 animate-spin rounded-full border-4 border-solid border-current border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]"
                                style="color: #fff;" role="status">
                                <span
                                    class="!absolute !-m-px !h-px !w-px !overflow-hidden !whitespace-nowrap !border-0 !p-0 ![clip:rect(0,0,0,0)]">Loading...</span>
                            </div>
                        </div>
                        {{ t('profile.saveChanges') }}
                    </Button>
                    <Button class=" !rounded-md py-2 px-4" severity="secondary" variant="outlined"
                        @click="$emit('update:visible', false)">{{ t('profile.cancel') }}</Button>
                </div>
            </div>
        </ProfileDialog>
    </div>
</template>