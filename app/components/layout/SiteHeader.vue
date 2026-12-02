<template>
    <header>
        <div class="mb-5 d-flex align-items-center enter" style="--i: 0">
            <NuxtLink to="/" class="profile-link rounded-circle" aria-label="Homepage">
                <NuxtImg format="webp" src="/img/profile.png" width="48" height="48" densities="x1 x2" quality="90" class="rounded-circle img-profile"
                    alt="Profile picture" fetchpriority="high" preload />
            </NuxtLink>
            <div class="hero-id">
                <component :is="as" class="hero-name m-0">Andrea Salvalaggio</component>
                <p class="hero-role m-0">
                    <span class="visually-hidden">Web Designer and Frontend Developer</span>
                    <span class="role-rotator" aria-hidden="true">
                        <span class="role-item">Web Designer</span>
                        <span class="role-item">Frontend Developer</span>
                    </span>
                </p>
            </div>
            <span class="nav-cta-ring ms-auto">
                <span class="nav-cta-spin nav-cta-spin--glow" aria-hidden="true" />
                <span class="nav-cta-spin" aria-hidden="true" />
                <a :href="contactUrl" class="nav-cta">
                    <img src="/img/icons/mail.svg" width="18" height="18" class="nav-cta-icon" alt="" aria-hidden="true">
                    Email
                </a>
            </span>
        </div>
        <span v-if="dock" class="nav-cta-ring nav-cta-dock" inert>
            <span class="nav-cta-spin" aria-hidden="true" />
            <a :href="contactUrl" class="nav-cta">
                <img src="/img/icons/mail.svg" width="20" height="20" class="nav-cta-icon" alt="" aria-hidden="true">
                Let’s work together
            </a>
        </span>
    </header>
</template>

<script setup lang="ts">
import connections from '~/data/connections.json'

// "as" lets a page that owns the h1 (the 404) render the name as a paragraph
// "dock" adds the floating Email button for phones (the home only)
withDefaults(defineProps<{ as?: string, dock?: boolean }>(), { as: 'h1', dock: false })

const contactUrl = connections.find((connection) => connection.url.startsWith('mailto:'))?.url
</script>

<style scoped lang="scss">
.profile-link {
    display: block;
    flex-shrink: 0;
    line-height: 0;
}

.img-profile {
    flex-shrink: 0;
    width: 48px;
    height: 48px;
    border: 1px solid $gray-750;
}

.hero-id {
    margin-left: $spacer-3;
}

.hero-name,
.hero-role {
    font-size: 14px;
    line-height: 20px;
}

.hero-name {
    font-weight: $font-weight-medium;
    color: $light;
}

.role-rotator {
    display: inline-grid;
    overflow: hidden;
    vertical-align: top;
}

.role-item {
    grid-area: 1 / 1;
    animation: role-swap 8s cubic-bezier(0.65, 0, 0.35, 1) infinite;

    & + & {
        animation-delay: -4s;
    }
}

@keyframes role-swap {
    0%,
    38% {
        opacity: 1;
        transform: translateY(0);
    }

    50% {
        opacity: 0;
        transform: translateY(-100%);
    }

    50.01%,
    88% {
        opacity: 0;
        transform: translateY(100%);
    }

    100% {
        opacity: 1;
        transform: translateY(0);
    }
}

.nav-cta-ring {
    --cta-fill: #{$gray-100};

    position: relative;
    isolation: isolate;
    display: inline-flex;
    flex-shrink: 0;
    border-radius: $radius-2;
    transition: translate 500ms cubic-bezier(0.25, 1, 0.5, 1);

    @media (hover: hover) and (pointer: fine) {
        &:hover {
            --cta-fill: #{$white};
        }
    }
}

.nav-cta-spin {
    position: absolute;
    inset: 0;
    z-index: -1;
    overflow: hidden;
    border-radius: inherit;
    transition: scale 160ms cubic-bezier(0.25, 1, 0.5, 1);

    &::before {
        content: "";
        position: absolute;
        top: 50%;
        left: 50%;
        width: 150%;
        aspect-ratio: 1;
        translate: -50% -50%;
        background: conic-gradient(var(--cta-fill) 0deg, var(--cta-fill) 180deg, $blue 280deg, $white 335deg, var(--cta-fill) 360deg);
        animation: cta-spin 5.5s linear infinite;
    }

    .nav-cta-ring:active & {
        scale: 0.97;
    }
}

.nav-cta-spin--glow {
    filter: blur(12px);
    opacity: 0.95;

    &::before {
        background: conic-gradient(transparent 0deg, transparent 180deg, $blue 280deg, $white 335deg, transparent 360deg);
    }

    @include down($bp-sm) {
        display: none;
    }
}

.nav-cta-dock {
    display: none;

    @include down($bp-sm) {
        --dock-bottom: calc(#{$spacer} + env(safe-area-inset-bottom));

        position: fixed;
        right: var(--gutter);
        bottom: var(--dock-bottom);
        left: var(--gutter);
        z-index: 10;
        display: flex;
        visibility: hidden;
        translate: 0 calc(100% + #{$spacer-8} + env(safe-area-inset-bottom));
        transition:
            translate 0.45s cubic-bezier(0.32, 0, 0.67, 0),
            visibility 0s linear 0.45s;

        &::before {
            content: "";
            position: absolute;
            right: calc(var(--gutter) * -1);
            bottom: calc(var(--dock-bottom) * -1);
            left: calc(var(--gutter) * -1);
            z-index: -2;
            height: calc(100% + var(--dock-bottom) + #{$spacer-5});
            background: linear-gradient(to top, $black 45%, rgba($black, 0));
            pointer-events: none;
        }

        &.is-docked {
            visibility: visible;
            translate: 0 0;
            transition: translate 0.5s cubic-bezier(0.25, 1, 0.5, 1);
        }

        .nav-cta-spin {
            box-shadow: 0 8px 28px rgba($blue, 0.35);
        }

        .nav-cta {
            justify-content: center;
            width: 100%;
            height: 50px;
            font-size: 16px;
        }

        .nav-cta-icon {
            width: 20px;
            height: 20px;
        }
    }
}

@keyframes cta-spin {
    to {
        rotate: 1turn;
    }
}

.nav-cta {
    color: $dark;
    border: 1.5px solid transparent;
    background: linear-gradient(var(--cta-fill), var(--cta-fill)) padding-box;
    transition: transform 160ms cubic-bezier(0.25, 1, 0.5, 1);
    -webkit-tap-highlight-color: transparent;

    @media (hover: hover) and (pointer: fine) {
        &:hover {
            color: $dark;
        }
    }
}

.nav-cta-icon {
    filter: brightness(0);
}

@media (prefers-reduced-motion: reduce) {
    .nav-cta-spin::before {
        animation: none;
    }

    .nav-cta-dock {
        opacity: 0;
        translate: 0 0;
        transition: opacity 0.2s ease, visibility 0s linear 0.2s;

        &.is-docked {
            opacity: 1;
            translate: 0 0;
            transition: opacity 0.2s ease;
        }
    }

    .role-item {
        animation: none;

        & + & {
            display: none;
        }
    }
}
</style>
