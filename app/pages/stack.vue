<template>
    <div class="page-shell">
        <div class="container p-0">
            <LayoutSiteHeader as="p" />
            <LazySectionsStacksSection hydrate-never />
        </div>
    </div>
</template>

<script setup>
useReveal()

usePageSeo({
    title: 'Stack | Andrea Salvalaggio',
    description: 'The languages, frameworks and tools I use every day to design and build.',
    path: '/stack'
})
</script>
