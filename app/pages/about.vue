<template>
    <div class="page-shell">
        <div class="container p-0">
            <LayoutSiteHeader as="p" />
            <LazySectionsAboutSections hydrate-never />
            <LazySectionsExperiencesSection hydrate-never />
        </div>
    </div>
</template>

<script setup>
useReveal()

usePageSeo({
    title: 'About | Andrea Salvalaggio',
    description: 'From graphic design to frontend development: the path, the roles and the way I work.',
    path: '/about'
})
</script>
