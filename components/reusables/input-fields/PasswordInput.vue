<template>
  <div class="mb-5">
    <div class="">
      <div v-if="labelType === 'raised'">
        <label
          :for="id"
          class="font-medium mb-1 block text-[#444444] dark:text-white"
          v-if="withLabel"
        >
          {{ t(`auth.${name}`) }}
        </label>
        <Field
          :name="name"
          :id="id"
          :rules="rules"
          :autocomplete="autocomplete"
          v-slot="{ field }"
          v-model="actualValue"
        >
          <Password
            :type="type"
            v-bind="field"
            fluid
            :placeholder="placeholder"
            :pt="{ root: '!rounded-none' }"
            toggleMask
            :feedback="false"
          />
        </Field>
      </div>
      <button
        type="button"
        class="absolute top-[50%] rtl:left-4 ltr:right-4 translate-y-[-50%] p-0 flex"
        @click="showPassword"
        v-if="isPassword"
      >
        <i
          class="i-heroicons-eye w-[1.5rem] h-[1.5rem] text-[#626262]"
          v-if="type === 'password'"
        ></i>
        <i
          class="i-heroicons-eye-slash w-[1.5rem] h-[1.5rem] text-[#626262]"
          v-else
        ></i>
        <span class="hidden">show / hide password</span>
      </button>
    </div>

    <!-- <ErrorMessage :name="name" v-slot="{ message }">
      <span class="text-[#dd3d45] font-medium text-sm">{{ message }} tttt</span>
    </ErrorMessage> -->
    <ErrorMessage :name="name" v-slot="{ message }">
  <span class="text-[#dd3d45] font-medium text-sm">
{{ message }}
  </span>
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
  rules: [String, Object],
  isPassword: { type: Boolean, default: false },
  autocomplete: { type: String, default: "off" },
  rows: { type: Number, default: 5 },
  withLabel: { type: Boolean, default: true },
  labelType: { type: String, default: "raised" },
});
const emit = defineEmits(["update:modelValue", "update-password"]);

const actualValue = ref(null);
const { t } = useI18n();

onMounted(() => {
  actualValue.value = props.modelValue;
});

watch(actualValue, () => {
  emit("update:modelValue", actualValue.value);
});

// Define Component Functions
const showPassword = () => {
  if (props.isPassword) {
    if (props.type == "password") {
      emit("update-password", "text");
      return;
    }
    emit("update-password", "password");
  }
};
</script>

<style lang="scss" scoped></style>
