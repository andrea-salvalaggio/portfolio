<template>
    <ul class="card-grid project-grid" data-carousel>
        <li v-for="(project, i) in projects" :key="project.id">
            <a :href="project.url" :target="project.target" rel="noopener noreferrer"
                class="project-card d-block text-decoration-none" :style="{ '--accent': project.accent }">
                <div class="project-thumb">
                    <NuxtImg format="webp" :src="project.image" :alt="project.description" width="540" height="405"
                        sizes="360px sm:280px" :loading="i === 0 ? 'eager' : 'lazy'" :fetchpriority="i === 0 ? 'high' : 'auto'"
                        decoding="async" class="project-image" />
                    <span class="project-badge">{{ project.badge }}</span>
                </div>
                <h3 class="project-title">
                    {{ project.title }}
                    <span class="visually-hidden">(opens in a new tab)</span>
                </h3>
                <p class="project-subtitle m-0">{{ project.subtitle }}</p>
            </a>
        </li>
    </ul>
    <div class="carousel-dots" aria-hidden="true">
        <span v-for="(project, i) in projects" :key="project.id" :class="{ 'is-active': i === 0 }" />
    </div>
</template>

<script setup lang="ts">
interface Project {
    id: number
    title: string
    subtitle: string
    badge: string
    description: string
    image: string
    url: string
    target: string
    accent?: string
}

defineProps<{ projects: Project[] }>()
</script>

<style scoped lang="scss">
.project-grid {
    @include up($bp-sm) {
        row-gap: $spacer-5;
    }
}

.project-card {
    transition: transform 160ms cubic-bezier(0.25, 1, 0.5, 1);

    &:active {
        transform: scale(0.985);
    }
}

.project-thumb {
    position: relative;
    aspect-ratio: 4 / 3;
    overflow: hidden;
    border: 1px solid $gray-900;
    border-radius: $radius-3;
    background-color: $gray-950;
    transition: border-color 0.3s ease, box-shadow 0.4s ease;
}

.project-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.5s cubic-bezier(0.25, 1, 0.5, 1);
}

.project-badge {
    position: absolute;
    right: 10px;
    bottom: 10px;
    padding: 2px 9px;
    font-size: 12px;
    font-weight: $font-weight-regular;
    line-height: 18px;
    color: $primary;
    border: 1px solid rgba($white, 0.12);
    border-radius: $radius-pill;
    background-color: rgba($black, 0.65);
}

.project-title {
    margin: $spacer-3 $spacer-0 2px;
    font-size: 15px;
    font-weight: $font-weight-medium;
    line-height: 20px;
    color: $primary;
}

.project-subtitle {
    font-size: 14px;
    line-height: 20px;
    color: $gray-500;
}

.carousel-dots {
    display: none;
}

@include down($bp-sm) {
    .card-grid {
        position: relative;
        display: flex;
        gap: $spacer-3;
        margin-inline: calc(var(--gutter) * -1);
        padding-inline: var(--gutter);
        overflow-x: auto;
        overscroll-behavior-x: contain;
        scroll-snap-type: x mandatory;
        scroll-padding-inline: var(--gutter);
        scrollbar-width: none;
        mask-image: linear-gradient(to right, transparent, $black var(--gutter), $black calc(100% - var(--gutter)), transparent);

        &::-webkit-scrollbar {
            display: none;
        }

        > li {
            flex: 0 0 92%;
            scroll-snap-align: start;
        }
    }

    .carousel-dots {
        display: flex;
        justify-content: center;
        gap: 6px;
        margin-top: $spacer-4;

        span {
            width: 6px;
            height: 6px;
            border-radius: $radius-pill;
            background-color: $gray-700;
            transition: width 0.3s cubic-bezier(0.25, 1, 0.5, 1), background-color 0.3s ease;
        }

        .is-active {
            width: 18px;
            background-color: $light;
        }
    }
}

@media (hover: hover) and (pointer: fine) {
    .project-card:hover,
    .project-card:focus-visible {
        .project-thumb {
            border-color: color-mix(in srgb, var(--accent, #{$gray-700}) 55%, transparent);
            box-shadow: 0 0 3rem 0 color-mix(in srgb, var(--accent, transparent) 18%, transparent);
        }

        .project-image {
            transform: scale(1.04);
        }
    }
}
</style>
