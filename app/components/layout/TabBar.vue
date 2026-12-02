<template>
    <div class="tab-fade" aria-hidden="true" />
    <nav class="tab-bar" aria-label="Main" :style="{ '--active': active }">
        <span class="tab-thumb" :class="{ 'is-hidden': active < 0 }" aria-hidden="true" />
        <NuxtLink v-for="page in pages" :key="page.to" :to="page.to" class="tab-link">
            <svg width="26" height="26" viewBox="0 0 24 24" class="tab-icon" aria-hidden="true">
                <path v-for="d in page.fill" :key="d" :d="d" class="tab-icon-fill" />
                <path v-for="d in page.line" :key="d" :d="d" />
            </svg>
            {{ page.label }}
        </NuxtLink>
    </nav>
</template>

<script setup>
// "fill" paths are outlined when idle and filled on the active tab, "line" paths stay outlined
const pages = [
    { to: '/', label: 'Home', fill: ['M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z'], line: [] },
    { to: '/about', label: 'About', fill: ['M12 4a4 4 0 1 1 0 8 4 4 0 0 1 0-8z', 'M4 21c0-4 3.6-6 8-6s8 2 8 6z'], line: [] },
    { to: '/stack', label: 'Stack', fill: ['M12 3 2 8l10 5 10-5z'], line: ['m2 13 10 5 10-5'] }
]

const route = useRoute()
const active = computed(() => pages.findIndex((page) => page.to === (route.path.replace(/\/$/, '') || '/')))
</script>

<style scoped lang="scss">
.tab-fade {
    position: fixed;
    inset: auto 0 0;
    z-index: 9;
    height: calc(60px + #{$spacer-8} + env(safe-area-inset-bottom));
    background: linear-gradient(to top, rgba($background, 0.5), rgba($background, 0));
    pointer-events: none;

    @include up($bp-lg) {
        display: none;
    }
}

.tab-bar {
    position: fixed;
    right: 0;
    bottom: max(env(safe-area-inset-bottom), #{$spacer});
    left: 0;
    z-index: 10;
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    width: min(300px, calc(100% - #{$spacer} * 2));
    margin-inline: auto;
    padding: 4px;
    border: 1px solid rgba($white, 0.1);
    border-radius: $radius-pill;
    background:
        linear-gradient(135deg, rgba($white, 0.1) 0%, rgba($white, 0.02) 40%, rgba($white, 0) 60%, rgba($white, 0.05) 100%),
        rgba(14, 14, 16, 0.42);
    box-shadow:
        0 10px 30px rgba($black, 0.45),
        inset 1px 1px 0 rgba($white, 0.28),
        inset -1px -1px 0 rgba($white, 0.06),
        inset 0 -10px 18px rgba($black, 0.25),
        inset 0 8px 14px rgba($white, 0.04);
    -webkit-backdrop-filter: blur(6px) saturate(170%) brightness(0.8);
    backdrop-filter: blur(6px) saturate(170%) brightness(0.8);

    @include up($bp-lg) {
        display: none;
    }
}

.tab-thumb {
    position: absolute;
    inset: 4px auto 4px 4px;
    width: calc((100% - 8px) / 3);
    border-radius: $radius-pill;
    background-color: rgba($white, 0.08);
    transform: translateX(calc(var(--active) * 100%));
    transition: transform 250ms cubic-bezier(0.23, 1, 0.32, 1), opacity 0.2s ease;

    &.is-hidden {
        opacity: 0;
    }

    @media (prefers-reduced-motion: reduce) {
        transition: none;
    }
}

.tab-link {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 2px;
    min-height: 60px;
    padding: $spacer-2;
    border-radius: $radius-pill;
    font-size: 12px;
    font-weight: $font-weight-medium;
    line-height: 16px;
    letter-spacing: 0;
    color: rgba($white, 0.82);
    -webkit-tap-highlight-color: transparent;
    transition: color 250ms cubic-bezier(0.23, 1, 0.32, 1), transform 120ms cubic-bezier(0.23, 1, 0.32, 1);

    &:active {
        transform: scale(0.97);
    }

    &.router-link-exact-active {
        color: $white;
    }

    @media (prefers-reduced-motion: reduce) {
        transition: none;
    }
}

.tab-icon {
    fill: none;
    stroke: currentColor;
    stroke-width: 2;
    stroke-linecap: round;
    stroke-linejoin: round;

    .router-link-exact-active & .tab-icon-fill {
        fill: currentColor;
    }
}
</style>
