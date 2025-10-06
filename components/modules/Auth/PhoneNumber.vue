<script setup>
    import { ref } from 'vue';
    
    const { t } = useI18n();

    const props = defineProps({
        selectedCode: String,
        phone: String
    });

    const emit = defineEmits(['update:phone', 'update:selectedCode']);

    const codes = ref([
        { name: '+966', value: '+966' },
        { name: '+2', value: '+2' },
        { name: '+1', value: '+1' },
        { name: '+4', value: '+4' },
    ]);

    const localSelectedCode = ref(props.selectedCode);

    watch(() => props.selectedCode, (newValue) => {
        localSelectedCode.value = newValue;
    });

    watch(localSelectedCode, (newValue) => {
        emit('update:selectedCode', newValue);
    });
</script>

<template>
    <InputGroup fluid class="w-full!">
        <InputText :value="props.phone" :placeholder="t('auth.phoneNumber.placeholder')" @input="e => {
            emit('update:phone', e.target.value)
        }" />
        <InputGroupAddon class="">
            <Select v-model="localSelectedCode" :options="codes" optionLabel="name" optionValue="value" inputmode="tel" disabled
                class="dir-number" :pt="{
                    dropdown: {
                        style: {
                            display: 'none'
                        }
                    },
                    label: {
                        style: {
                            padding: '0px 4px',
                            letterSpacing: '2px',
                            backgroundColor: 'transparent',
                            minWidth: '60px'
                        }
                    },
                    option: {
                        style: {
                            direction: 'ltr',
                            letterSpacing: '2px'
                        }
                    }
                }" />
        </InputGroupAddon>
    </InputGroup>
</template>

<style scoped>
    .dir-number {
        direction: ltr;
        border: 0px !important;
    }
</style>