<script setup>
    const showDialogChangeCity = ref(false)
    const selectedCity = ref('value-1');
    const cities = ref([
        { name: 'الدمام', value: 'value-1' },
        { name: 'الرياض', value: 'value-2' },
        { name: 'الخبر', value: 'value-3' },
        { name: 'الأحساء', value: 'value-4' },
        { name: 'تبوك', value: 'value-5' },
    ]);

    defineEmits(['update:visible']);
</script>

<template>
    <!-- eslint-disable -->
    <ProfileDialog heading="تغيير المنطقة"
        description="قم بتغيير المنطقة المسجلة بالحساب حسب نطاق تواجدك, سوف تؤثر النتائج على الفرص المتاحة"
        v-model:visible="showDialogChangeCity" @update:visible="showDialogChangeCity = $event">
        <div>
            <Select v-model="selectedCity" :options="cities" optionLabel="name" optionValue="value"
                placeholder="اختار دولة" class="w-full mb-6" disabled :pt="{
                    dropdown: {
                        style: {
                            display: 'none'
                        }
                    },
                }" />

            <Listbox v-model="selectedCity" :options="cities" optionLabel="name" optionValue="value"
                class="w-full custom-listbox" />

            <div class="flex gap-4 justify-end mt-6">
                <Button class=" !rounded-md py-2 px-4 hover:animate-pulse"
                    @click="showDialogChangeCity = false; $emit('update:visible', false)">حفظ
                    التغيير</Button>
                <Button class=" !rounded-md py-2 px-4" severity="secondary" variant="outlined"
                    @click="showDialogChangeCity = false; $emit('update:visible', false)">إلغاء</Button>
            </div>
        </div>
    </ProfileDialog>
</template>