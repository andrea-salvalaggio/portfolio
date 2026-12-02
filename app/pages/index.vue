<template>
    <div class="page-shell">
        <LazySectionsHeroSections hydrate-never />
        <LazySectionsProjectsSection hydrate-never />
        <LazySectionsExperiencesSection hydrate-never :limit="3" />
    </div>
</template>

<script setup>
useReveal()
useCarouselDots()
useEmailDock()

usePageSeo({
    title: 'Andrea Salvalaggio | Web & Frontend Developer',
    description: "I'm a Web & Frontend Developer focused on building experiences and turning ideas into interfaces",
    path: '/'
})
</script>
