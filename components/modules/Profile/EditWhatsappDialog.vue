<script setup>
    const showDialogChangeWhatsapp = ref(false)
    const codes = ref([
        { name: '+966', value: '+966' },
        { name: '+2', value: '+2' },
        { name: '+1', value: '+1' },
        { name: '+4', value: '+4' },
    ]);
    const selectedCode = ref('+966');
    const phoneWhats = ref('');

    defineEmits(['update:visible']);
</script>

<template>
    <!-- eslint-disable -->
    <ProfileDialog heading="رقم الوتس اب" description="قم بتغيير رقم الوتس اب "
        v-model:visible="showDialogChangeWhatsapp" @update:visible="showDialogChangeWhatsapp = $event">
        <div class=" ">
            <InputGroup fluid class="w-full!">
                <InputText :value="phoneWhats" placeholder="رقم الوتس اب الجديد" />
                <InputGroupAddon class="">
                    <Select v-model="selectedCode" :options="codes" optionLabel="name" optionValue="value"
                        inputmode="tel" class="dir-number" :pt="{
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

            <div class="flex gap-4 justify-end mt-6">
                <Button class=" !rounded-md py-2 px-4 hover:animate-pulse"
                    @click="showDialogChangeWhatsapp = false; $emit('update:visible', false)">حفظ
                    التغيير</Button>
                <Button class=" !rounded-md py-2 px-4" severity="secondary" variant="outlined"
                    @click="showDialogChangeWhatsapp = false; $emit('update:visible', false)">إلغاء</Button>
            </div>
        </div>
    </ProfileDialog>
</template>

<style scoped>
    .dir-number {
        direction: ltr;
        border: 0px !important;
    }
</style>