<template>
    <footer class="site-footer">
        <div class="container p-0">
            <div class="footer-nav">
                <nav aria-label="Footer">
                    <p class="footer-title">Navigate</p>
                    <NuxtLink v-for="page in pages" :key="page.to" :to="page.to" class="footer-link link-underline">{{ page.label }}</NuxtLink>
                </nav>
                <div>
                    <p class="footer-title">Connect</p>
                    <a v-for="link in connections" :key="link.id" :href="link.url" class="footer-link link-underline"
                        v-bind="link.url.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {}">{{ link.label }}</a>
                </div>
            </div>
            <p class="footer-copy m-0">© {{ year }} Andrea Salvalaggio</p>
        </div>
    </footer>
</template>

<script setup>
import connections from '~/data/connections.json'

const pages = [
    { to: '/', label: 'Home' },
    { to: '/about', label: 'About' },
    { to: '/stack', label: 'Stack' }
]

const year = new Date().getFullYear()
</script>

<style scoped lang="scss">
.site-footer {
    margin-top: $spacer-6;
    padding: $spacer-0 $spacer-4 $spacer-6;

    @include down($bp-sm) {
        padding-inline: $spacer + $spacer-1;
    }

    @include down($bp-compact) {
        padding-inline: $spacer;
    }

    @include down($bp-lg) {
        padding-bottom: calc(#{$spacer-7} + #{$spacer-6} + env(safe-area-inset-bottom));
    }
}

.footer-nav {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: $spacer-4;
    padding-block: $spacer-5;
    border-top: 1px solid $gray-900;

    > * {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: $spacer-2;
    }
}

.footer-title {
    margin-bottom: $spacer-1;
    font-size: $font-size-tiny;
    font-weight: $font-weight-medium;
    line-height: $line-height-medium;
    color: $gray-500;
}

.footer-link {
    font-size: $font-size-tiny;
    font-weight: $font-weight-regular;
    line-height: $line-height-medium;
    color: $gray-300;
    background-position-y: 100%;
    transition:
        color 0.2s ease,
        background-size 0.3s cubic-bezier(0.25, 1, 0.5, 1);

    @media (prefers-reduced-motion: reduce) {
        transition: color 0.2s ease;
    }
}

.footer-copy {
    padding-top: $spacer-3;
    font-size: $font-size-tinyer;
    line-height: $line-height-base;
    color: $gray-500;
}
</style>
