<template>
    <a :href="href" class="btn-link btn-round" :class="{ 'btn-round--text': text }" target="_blank" rel="noopener noreferrer" :title="label">
        <template v-if="text">
            <span aria-hidden="true">{{ text }}</span>
            <img src="/img/icons/arrow-top-right.svg" width="8" height="8" class="btn-round-arrow" alt="" aria-hidden="true">
        </template>
        <font-awesome-icon v-else :icon="icon" aria-hidden="true" />
        <span class="visually-hidden">{{ label }} (opens in a new tab)</span>
    </a>
</template>

<script setup lang="ts">
// "text" turns the round icon into a labelled pill with the arrow, for links whose icon alone is ambiguous
defineProps<{
    href: string
    label: string
    icon?: string[]
    text?: string
}>()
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
    width: auto;
    padding-inline: $spacer + $spacer-1 $spacer;
    font-size: 14px;
    font-weight: $font-weight-medium;
    border-radius: $radius-pill;
}

.btn-round-arrow {
    transform: scale(1.35);
    transition: transform 0.3s cubic-bezier(0.25, 1, 0.5, 1);

    @media (hover: hover) and (pointer: fine) {
        .btn-round--text:hover & {
            transform: scale(1.35) rotate(45deg);
        }
    }
}
</style>
