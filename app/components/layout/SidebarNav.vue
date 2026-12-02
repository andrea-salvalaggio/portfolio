<template>
    <nav class="sidebar-nav" aria-label="Main" :style="{ '--active': active }">
        <span class="sidebar-dot" :class="{ 'is-hidden': active < 0 }" aria-hidden="true" />
        <NuxtLink v-for="page in pages" :key="page.to" :to="page.to" class="sidebar-link link-underline">{{ page.label }}</NuxtLink>
    </nav>
</template>

<script setup>
const pages = [
    { to: '/', label: 'Home' },
    { to: '/about', label: 'About' },
    { to: '/stack', label: 'Stack' }
]

// One dot for the whole nav: it slides to the active page instead of jumping between items
const route = useRoute()
const active = computed(() => pages.findIndex((page) => page.to === (route.path.replace(/\/$/, '') || '/')))
</script>

<style scoped lang="scss">
.sidebar-nav {
    position: fixed;
    top: 9rem;
    left: max(#{$spacer-5}, calc(50% - 640px + #{$spacer-4}));
    z-index: 10;
    display: none;
    flex-direction: column;
    gap: $spacer-1;

    @include up($bp-lg) {
        display: flex;
    }
}

.sidebar-dot {
    position: absolute;
    top: 11px;
    left: -17px;
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background-color: $blue;
    box-shadow: 0 0 0 4px rgba($blue, 0.2);
    translate: 0 calc(-50% + var(--active) * (22px + #{$spacer-1}));
    transition: translate 0.4s cubic-bezier(0.25, 1, 0.5, 1), opacity 0.2s ease;

    &.is-hidden {
        opacity: 0;
    }

    @media (prefers-reduced-motion: reduce) {
        transition: none;
    }
}

.sidebar-link {
    font-size: 14px;
    line-height: 22px;
    color: $gray-500;

    &.router-link-exact-active {
        color: $primary;
        background-size: 0 1px;
    }
}
</style>
