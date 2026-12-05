<template>
    <section id="experience" class="experiences-section page-section">
        <h2 class="section-label reveal reveal--item">Work</h2>
        <ul class="list-unstyled m-0">
            <li v-for="(experience, i) in shown" :key="experience.id" class="reveal reveal--item">
                <UiExperiencesLink :experience="experience" :version="`v${experiences.length - i}.0`" />
            </li>
        </ul>
        <NuxtLink v-if="limit" to="/about" class="section-more reveal reveal--item">
            <span class="link-underline">The full story on About</span>
            <img src="/img/icons/arrow-top-right.svg" width="8" height="8" class="section-more-icon" alt="" aria-hidden="true">
        </NuxtLink>
    </section>
</template>

<script setup>
import experiences from '~/data/experiences.json'

// "limit" shows only the latest roles (the home) and links to the full list on About
const props = defineProps({ limit: { type: Number, default: 0 } })

const shown = props.limit ? experiences.slice(0, props.limit) : experiences
</script>

<style scoped lang="scss">
.experiences-section .section-label {
    margin-bottom: $spacer-1;
}
</style>
