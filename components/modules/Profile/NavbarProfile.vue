<template>
    <ClientOnly>
        <ul class="flex gap-6 container mx-auto mb-10 flex-wrap">
            <li v-for="(link, index) in filteredLinks" :key="index">
                <NuxtLink :to="linkTo(link.value)"
                    :class="`pb-1 px-0.5 border-b transition-all font-bold duration-300 ${active === link.value ? 'text-[#2D4F97] border-b-[#2D4F97]' : 'border-transparent  hover:text-[#2D4F97] hover:border-b-[#2D4F97]'}`">
                    {{
                        link.label }}</NuxtLink>
            </li>
        </ul>
    </ClientOnly>
</template>

<script setup>
    const localePath = useLocalePath()
    const { t } = useI18n()
    const links = [
        { value: '', label: t('profile.personalData') },
        { value: 'wallet', label: t('profile.wallet') },
        // { value: 'w', label: 'الإهتمامات و المفضلة' },
        { value: 'opportunities', label: t('profile.opportunities') },
        { value: 'plans', label: t('profile.plans') },
        { value: 'advertisements', label: t('profile.myAdvertisements') },
        // { value: 'w', label: 'أخباري' },
    ]
    const authStore = useUserAuth()
    const userType = computed(() => {
        const user = authStore?.authedUserData || {}
        return (user.type || user.user_type || '').toString().toUpperCase()
    })
    const isInvestor = computed(() => userType.value === 'INVESTOR')
    const filteredLinks = computed(() => isInvestor.value ? links.filter(l => (l.value === '' || l.value === 'plans')) : links)
    const linkTo = (value) => localePath(value ? `/profile/${value}` : '/profile')
    defineProps({
        active: String,
    })
</script>

<style scoped></style>