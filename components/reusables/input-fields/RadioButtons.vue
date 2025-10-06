<template>
  <div>
    <div class="relative">
      <div class="flex items-center">
        <div class="pe-2 flex items-center justify-center">
          <Field :name="name" :id="id" :rules="rules" v-slot="{ field }">
            <RadioButton
              v-bind="field"
              v-model="actualValue"
              :name="name"
              variant="filled"
              :pt="{
                root: ' !w-4 !h-4 !rounded-full',
                box: ' !w-4 !h-4 !rounded-full',
                icon: '!w-3 !h-3',
              }"
            />
          </Field>
        </div>

        <label
          :for="id"
          class="font-medium block text-[#444444] dark:text-white"
          v-if="label"
        >
          {{ label }}
        </label>
        <div v-else>
          <slot name="label"></slot>
        </div>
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
  label: { type: String, default: "" },
  placeholder: { type: String, default: "" },
  rules: [String, Object],
  labelType: { type: String, default: "inline" },
});

const emit = defineEmits(["update:modelValue", "update-password"]);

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
