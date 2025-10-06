<script setup></script>

<template>
    <div>
        <Toast
            :pt="{
                root: {
                    class: '!z-[9999]',
                },
                message: ({ props }) => ({
                    class: [
                        '!backdrop-blur-[10px] !rounded-md',
                        {
                            '!bg-blue-50/60 dark:!bg-blue-500/20':
                                props.message.severity == 'info',
                            '!bg-green-50/60 dark:!bg-green-500/20':
                                props.message.severity == 'success',
                            '!bg-orange-50/60 dark:!bg-orange-500/20':
                                props.message.severity == 'warn',
                            '!bg-red-50/60 dark:!bg-red-500/20':
                                props.message.severity == 'error',
                        },
                    ],
                }),
                messageContent: {
                    class: '!items-center',
                },
                messageIcon: {
                    class: '!w-[1rem] !h-[1rem] mr-1',
                },
                summary: {
                    class: '!text-sm',
                },
                detail: ({ props }) => ({
                    class: [{ hidden: !props.message.detail }],
                }),
                closeButton: {
                    class: '!size-4',
                },
                closeIcon: {
                    class: '!size-3 mb-2',
                },
            }"
        />
        <SubNav />
        <Navbar />
        <!-- <ScrollingTicker /> -->
        <div class="main_content" :key="$route.fullPath">
            <slot />
        </div>
        <Footer />
    </div>
</template>
<style>
.main_content {
    min-height: 50vh;
}
</style>
