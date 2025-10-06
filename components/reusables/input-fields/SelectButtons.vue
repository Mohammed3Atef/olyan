<template>
  <div>
    <div class="relative">
      <FloatLabel class="mt-4" variant="on" v-if="labelType == 'float'">
        <Field :name="name" :id="id" :rules="rules" v-slot="{ field }">
          <SelectButton
            v-bind="field"
            :optionLabel="optionLabel"
            :options="options"
            :placeholder="placeholder"
            v-model="actualValue"
            :pt="{
              root: `flex w-full ${customRootStyle}`,
              pcToggleButton: { root: `${customButtonStyle}` },
            }"
          />
        </Field>

        <label :for="id">
          {{ name }}
        </label>
      </FloatLabel>

      <div
        v-if="labelType === 'raised'"
        :class="{
          'flex items-center justify-between': displayMode === 'inline',
        }"
      >
        <label
          :for="id"
          class="font-medium mb-1 block text-[#444444] dark:text-white"
          v-if="withLabel"
        >
          {{ name }}
        </label>
        <Field :name="name" :id="id" :rules="rules" v-slot="{ field }">
          <SelectButton
            v-bind="field"
            :optionLabel="optionLabel"
            :options="options"
            v-model="actualValue"
            :placeholder="placeholder"
            :pt="{
              root: `flex w-full ${customRootStyle}`,
              pcToggleButton: {
                root: `!text-[#2BBFB4] ${customButtonStyle}`,
              },
            }"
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
  customRootStyle: { type: String, default: "" },
  customButtonStyle: { type: String, default: "" },
  displayMode: { type: String, default: "block" },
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
