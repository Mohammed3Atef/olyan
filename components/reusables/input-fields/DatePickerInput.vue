<template>
    <div class="mb-5">
        <div class="relative">
            <InputGroup v-if="labelType == 'float'">
                <InputGroupAddon v-if="groupedInput">
                    <slot name="input_prepend"></slot>
                </InputGroupAddon>
                <FloatLabel class="mt-4" variant="on">
                    <Field
                        :name="name"
                        :id="id"
                        :rules="rules"
                        v-slot="{ field }"
                        v-model="actualValue"
                    >
                        <DatePicker
                            class="[&.p-invalid]:!border-red-500"
                            v-bind="field"
                            :id="id"
                            :aria-describedby="id"
                            :minDate="startDate"
                            :maxDate="endDate"
                            v-model="actualValue"
                        />
                    </Field>

                    <label :for="id">
                        {{ name }}
                    </label>
                </FloatLabel>
            </InputGroup>

            <div v-if="labelType === 'raised'">
                <label
                    :for="id"
                    class="font-medium mb-1 block text-[#444444] dark:text-white"
                    v-if="withLabel"
                >
                    {{ name }}
                </label>
                <InputGroup>
                    <InputGroupAddon v-if="groupedInput">
                        <slot name="input_prepend"></slot>
                    </InputGroupAddon>
                    <Field
                        :name="name"
                        :id="id"
                        :rules="rules"
                        v-slot="{ field }"
                        v-model="actualValue"
                    >
                        <DatePicker
                            v-bind="field"
                            class="[&.p-invalid]:!border-red-500"
                            :id="id"
                            :aria-describedby="id"
                            :minDate="startDate"
                            :maxDate="endDate"
                            v-model="actualValue"
                            :pt="{
                                root: '!font-english ',
                                pcToggleButton: {
                                    root: `!text-sm`,
                                },
                            }"
                        />
                    </Field>
                </InputGroup>
            </div>
        </div>
        <ErrorMessage :name="name" v-slot="{ message }">
            <span class="text-[#dd3d45] font-medium text-sm">{{
                message
            }}</span>
        </ErrorMessage>
    </div>
</template>

<script setup>
// Define props and emits
const props = defineProps({
    modelValue: [String, Number],
    id: { type: String, default: "" },
    name: { type: String, default: "" },
    placeholder: { type: String, default: "" },
    rules: [String, Object],
    withLabel: { type: Boolean, default: true },
    labelType: { type: String, default: "raised" },
    startDate: {
        required: false,
    },
    endDate: {
        required: false,
    },
    groupedInput: {
        type: Boolean,
        required: false,
        default: false,
    },
});

const emit = defineEmits(["update:modelValue"]);

const actualValue = ref(null);

onMounted(() => {
    actualValue.value = props.modelValue;
});

watch(actualValue, () => {
    emit("update:modelValue", actualValue.value);
});

// Define Component Functions
</script>

<style lang="scss" scoped></style>
