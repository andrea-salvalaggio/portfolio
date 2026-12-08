<template>
    <a :href="href" class="btn-link btn-round" :class="{ 'btn-round--text': text }" v-bind="external ? { target: '_blank', rel: 'noopener noreferrer' } : {}" :title="label">
        <span v-if="text" aria-hidden="true">{{ text }}</span>
        <font-awesome-icon v-else :icon="icon" aria-hidden="true" />
        <span class="visually-hidden">{{ label }}<template v-if="external"> (opens in a new tab)</template></span>
    </a>
</template>

<script setup lang="ts">
// "text" puts a short label in the circle, for links without a recognisable icon
const props = defineProps<{
    href: string
    label: string
    icon?: string[]
    text?: string
}>()

// mailto opens the mail app, not a new tab
const external = !props.href.startsWith('mailto:')
</script>

<style scoped lang="scss">
.btn-round {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: $spacer-2;
    width: 44px;
    height: 44px;
    font-size: 17px;
    border-radius: 50%;
}

.btn-round--text {
    font-size: $font-size-base;
    font-weight: $font-weight-semibold;
}
</style>
