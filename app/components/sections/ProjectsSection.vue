<template>
    <section id="projects" class="projects-section page-section reveal">
        <UiProjectList :projects="projects" />
    </section>
</template>

<script setup>
import projects from '~/data/projects.json'
</script>
