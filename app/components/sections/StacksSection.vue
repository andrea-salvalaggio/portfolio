<template>
    <section id="stack" class="stacks-section">
        <div class="enter" style="--i: 1">
            <h1 class="page-title">Stack</h1>
            <p class="page-intro">The tools I use every day to design and build.</p>
        </div>
        <div v-for="group in groups" :key="group.name" class="stack-group">
            <h2 class="section-label m-0 reveal reveal--item">{{ group.name }}</h2>
            <ul class="list-unstyled m-0">
                <li v-for="stack in group.items" :key="stack.id" class="stack-item reveal reveal--item" :style="{ '--tag-color': stack.color }">
                    <span class="stack-icon">
                        <font-awesome-icon :icon="stack.icon" aria-hidden="true" />
                    </span>
                    <span class="stack-label">{{ stack.label }}</span>
                    <span class="stack-description">{{ stack.description }}</span>
                </li>
            </ul>
        </div>
    </section>
</template>

<script setup>
import stacks from '~/data/stacks.json'

const groups = ['Code', 'Design', 'Workflow', 'AI'].map((name) => ({
    name,
    items: stacks.filter((stack) => stack.category === name)
}))
</script>

<style scoped lang="scss">
.stack-group + .stack-group {
    margin-top: $spacer-6;
}

.stack-group .section-label {
    margin-bottom: $spacer-1;
}

.stack-item {
    display: grid;
    grid-template-columns: 36px minmax(0, 1fr) auto;
    align-items: center;
    gap: $spacer-3;
    padding: $spacer-3 $spacer-0;
    border-bottom: 1px solid $gray-900;

    &:last-child {
        border-bottom: 0;
    }

    @media (hover: hover) and (pointer: fine) {
        &:hover .stack-icon {
            border-color: color-mix(in srgb, var(--tag-color, #{$light}) 45%, #{$gray-900});
            box-shadow: 0 0 24px -4px color-mix(in srgb, var(--tag-color, #{$light}) 55%, transparent);
        }
    }
}

.stack-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    font-size: 17px;
    color: var(--tag-color, #{$light});
    border: 1px solid $gray-900;
    border-radius: $radius-2;
    background-color: $surface;
    transition: border-color 0.3s ease, box-shadow 0.4s ease;
}

.stack-label {
    font-size: 15px;
    font-weight: $font-weight-medium;
    line-height: 20px;
    color: $primary;
}

.stack-description {
    font-size: 14px;
    line-height: 20px;
    color: $gray-500;
}
</style>
