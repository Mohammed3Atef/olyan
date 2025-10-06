<template>
  <div class="mb-5">
    <div class="relative">
      <FloatLabel class="mt-4" variant="on" v-if="labelType == 'float'">
        <Field :name="name" :id="id" :rules="rules" v-slot="{ field }">
          <Select
            v-bind="field"
            :optionLabel="optionLabel"
            :optionValue="optionValue"
            v-model="actualValue"
            :options="options"
            :placeholder="placeholder"
            class="w-full"
          />
        </Field>

        <label :for="id">
          {{ name }}
        </label>
      </FloatLabel>

      <div v-if="labelType === 'raised'">
        <label
          :for="id"
          class="font-medium mb-1 block text-[#444444] dark:text-white"
          v-if="withLabel"
        >
          {{ name }}
        </label>
        <Field :name="name" :id="id" :rules="rules" v-slot="{ field }">
          <Select
            v-bind="field"
            :optionLabel="optionLabel"
            :optionValue="optionValue"
            v-model="actualValue"
            :options="options"
            :placeholder="placeholder"
            class="w-full"
          />
        </Field>
      </div>
    </div>

    <ErrorMessage :name="name" v-slot="{ message }">
      <span class="text-[#dd3d45] font-medium text-sm">{{ message }}</span>
    </ErrorMessage>
  </div>
</template>

<script setup>
// Define props and emits
const props = defineProps({
  modelValue: [String, Number, Object],
  id: { type: String, default: "" },
  name: { type: String, default: "" },
  placeholder: { type: String, default: "" },
  rules: [String, Object],
  withLabel: { type: Boolean, default: true },
  labelType: { type: String, default: "raised" },
  options: { type: Array, default: () => [] },
  optionLabel: { type: String, default: "name" },
  optionValue: { type: String, default: "id" },
  customStyle: { type: String, default: "" },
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
