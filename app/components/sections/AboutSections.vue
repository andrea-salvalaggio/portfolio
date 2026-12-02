<template>
    <section id="about" class="about-sections">
        <div class="enter" style="--i: 1">
            <h1 class="page-title">About</h1>
            <p class="page-intro">
                I’m a Web & Frontend Developer with a solid background in graphic design. I’m a practical and curious person, always focused on improving what I do.
            </p>
        </div>
        <article v-for="era in eras" :key="era.title" class="about-era">
            <p class="section-label m-0 reveal reveal--item">{{ era.years }}</p>
            <h2 class="about-era-title reveal reveal--item">{{ era.title }}</h2>
            <p class="reveal reveal--item">{{ era.text }}</p>
            <ul class="list-unstyled m-0">
                <li v-for="experience in era.roles" :key="experience.id" class="reveal reveal--item">
                    <UiExperiencesLink :experience="experience" :version="`v${experiences.length - experiences.indexOf(experience)}.0`" />
                </li>
            </ul>
        </article>
    </section>
</template>

<script setup>
import experiences from '~/data/experiences.json'

const roles = (...ids) => experiences.filter((experience) => ids.includes(experience.id))

// Newest first, like the Work list: the path is read from today back to where it started
const eras = [
    {
        years: '2026 - Present',
        title: 'Frontend',
        text: 'I work in a software house focused on digital printing, where I combine visual attention and functionality in web projects.',
        roles: roles(1)
    },
    {
        years: '2023 - 2026',
        title: 'Between design and code',
        text: 'Web Designer at VG7. I sat right between design and code, creating interfaces that are visually solid, functional and usable.',
        roles: roles(2)
    },
    {
        years: '2022',
        title: 'The switch',
        text: 'At some point, focusing only on visuals wasn’t enough: I wanted to understand how the things I design actually work. So I followed an intensive path of 700+ hours, building complete projects with HTML, CSS, JavaScript, Vue.js, PHP and Laravel.',
        roles: roles(3)
    },
    {
        years: '2014 - 2022',
        title: 'Design first',
        text: 'Design is where I started: over the years I developed a sharp eye for detail, visual hierarchy and user experience.',
        roles: roles(4, 5)
    }
]
</script>

<style scoped lang="scss">
.about-era {
    margin: $spacer-6 calc(var(--gutter) * -1) $spacer-0;
    padding: $spacer-6 var(--gutter) $spacer-0;
    border-top: 1px solid $gray-900;

    li:last-child :deep(.experience-row) {
        border-bottom: 0;
    }
}

.about-era-title {
    @include serif-wide;

    margin: $spacer-1 $spacer-0 $spacer-3;
    font-family: $font-serif;
    font-size: 30px;
    font-weight: $font-weight-regular;
    line-height: 34px;
    letter-spacing: -0.01em;
}
</style>
