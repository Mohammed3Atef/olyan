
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
            :value="modelValue"
            :id="id"
            @input="$emit('update:modelValue', $event.target.value)"
            :rules="rules"
            :autocomplete="autocomplete"
            v-slot="{ field }"
          >
            <InputText
              :type="type"
              v-bind="field"
              fluid
              :placeholder="placeholder"
              :disabled="disabled"
              :pt="{
                root: `${
                  type === 'email' || type === 'number'
                    ? '!font-english !text-sm'
                    : ''
                } `,
              }"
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
            :value="modelValue"
            :id="id"
            @input="$emit('update:modelValue', $event.target.value)"
            :rules="rules"
            :autocomplete="autocomplete"
            v-slot="{ field }"
          >
            <InputText
              :type="type"
              v-bind="field"
              fluid
              :placeholder="placeholder"
              :disabled="disabled"
              :pt="{
                root: `${
                  type === 'email' || type === 'number'
                    ? '!font-english !text-sm'
                    : ''
                } `,
              }"
            />
          </Field>
        </InputGroup>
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
  modelValue: [String, Number],
  id: { type: String, default: "" },
  name: { type: String, default: "" },
  placeholder: { type: String, default: "" },
  type: { type: String, default: "text" },
  rules: [String, Object, Function], // Updated to include Function
  autocomplete: { type: String, default: "off" },
  withLabel: { type: Boolean, default: true },
  labelType: { type: String, default: "raised" },
  groupedInput: {
    type: Boolean,
    required: false,
    default: false,
  },
  disabled: { type: Boolean, default: false }, // Add disabled prop
});

const emit = defineEmits(["update:modelValue"]);
</script>

<style lang="scss" scoped></style>