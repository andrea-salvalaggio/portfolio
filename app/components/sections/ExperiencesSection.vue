<template>
    <section id="experience" class="experiences-section page-section">
        <h2 class="section-label reveal reveal--item">Work</h2>
        <ul class="card-list">
            <li v-for="(experience, i) in shown" :key="experience.id" class="surface-card reveal reveal--item"
                :class="{ 'experience-card--current': experience.current }">
                <UiExperiencesLink :experience="experience" :version="`v${experiences.length - i}.0`" />
            </li>
        </ul>
        <NuxtLink v-if="limit" to="/about" class="section-more reveal reveal--item">The full story on About →</NuxtLink>
    </section>
</template>

<script setup>
import experiences from '~/data/experiences.json'

// "limit" shows only the latest roles (the home) and links to the full list on About
const props = defineProps({ limit: { type: Number, default: 0 } })

const shown = props.limit ? experiences.slice(0, props.limit) : experiences
</script>

<style scoped lang="scss">
.surface-card.experience-card--current {
    position: relative;
    isolation: isolate;
    overflow: hidden;
    padding: 1px;
    border: 0;

    &::before,
    &::after {
        content: "";
        position: absolute;
    }

    &::before {
        top: 50%;
        left: 50%;
        z-index: -2;
        width: 150%;
        aspect-ratio: 1;
        translate: -50% -50%;
        background: conic-gradient($gray-800 0deg, $gray-800 250deg, $gray-400 300deg, $blue 330deg, $gray-800 360deg);
        animation: experience-border 5s linear infinite;

        @media (prefers-reduced-motion: reduce) {
            animation: none;
        }
    }

    &::after {
        inset: 1px;
        z-index: -1;
        border-radius: calc(#{$radius-3} - 1px);
        background-color: $surface;
    }
}

@keyframes experience-border {
    to {
        rotate: 1turn;
    }
}
</style>

