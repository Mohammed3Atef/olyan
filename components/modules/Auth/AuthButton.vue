<script setup>
const props = defineProps({
    label: String,
    onClick: Function,
    isLoading: {
        type: Boolean,
        default: false,
    },
    disabled: {
        type: Boolean,
        default: false,
    },
});

const clickHandler = () => {
    if (props.onClick && !props.isLoading && !props.disabled) {
        props.onClick();
    }
};
</script>

<template>
    <Button
        :label="isLoading ? '' : label"
        fluid
        class=""
        :onclick="clickHandler"
        :disabled="isLoading || disabled"
        :pt="{
            root: {
                style: {
                    'border-radius': '8px',
                },
            },
            label: {
                style: {
                    'font-weight': '700',
                },
            },
        }"
    >
        <template v-if="isLoading">
            <div class="flex items-center justify-center">
                <ProgressSpinner />
            </div>
        </template>
    </Button>
</template>
