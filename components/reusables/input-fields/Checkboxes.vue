<template>
    <div>
        <div class="relative">
            <div class="flex items-center">
                <div class="pe-2 flex items-center justify-center">
                    <Field :name="name" :id="id" :rules="rules" v-slot="{ field }">
                        <Checkbox
                            :inputId="id"
                            :binary="isBinary"
                            name="pizza"
                            variant="filled"
                            :pt="{ root: ' !w-4 !h-4', box: ' !w-4 !h-4', icon: '!w-3 !h-3' }"
                            :modelValue="field.value"
                            @change="field.handleChange($event.target.checked)"
                        />
                    </Field>
                </div>

                <label v-if="label" :for="id" class="font-medium block text-[#444444] dark:text-white">
                    {{ label }}
                </label>
                <slot v-else name="label"></slot>
            </div>
        </div>

        <ErrorMessage :name="name" v-slot="{ message }">
            <span class="text-[#dd3d45] font-medium text-sm">{{ message }}</span>
        </ErrorMessage>
    </div>
</template>

<script setup>
defineProps({
    modelValue: [String, Number, Object, Boolean],
    id: { type: String, default: "" },
    name: { type: String, default: "" },
    label: { type: String, default: "" },
    rules: [String, Object],
    isBinary: { type: Boolean, default: false },
});
</script>
