<template>
    <div class="experience-row">
        <span class="experience-version">{{ version }}</span>
        <div class="experience-head">
            <h3 class="experience-title m-0">{{ experience.role }}</h3>
            <p class="experience-company m-0">{{ experience.company }}</p>
        </div>
        <span class="experience-period" :class="{ 'experience-period--current': experience.current }">
            <span v-if="experience.current" class="live-dot" aria-hidden="true" />
            {{ experience.period }}<template v-if="experience.current"> Present</template>
        </span>
    </div>
</template>

<script setup>
defineProps({
    experience: {
        type: Object,
        required: true
    },
    // Newest first, so the latest role is the highest version
    version: {
        type: String,
        required: true
    }
})
</script>

<style scoped lang="scss">
.experience-row {
    display: grid;
    grid-template-columns: 44px minmax(0, 1fr) auto;
    align-items: center;
    gap: $spacer-3;
    padding: $spacer-3 $spacer-0;
    border-bottom: 1px solid $gray-900;
}

.experience-version {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 32px;
    font-family: $font-mono;
    font-size: 11px;
    font-weight: $font-weight-medium;
    color: $gray-300;
    border: 1px solid $gray-900;
    border-radius: $radius-2;
}

.experience-title {
    font-size: 15px;
    font-weight: $font-weight-medium;
    line-height: 20px;
    color: $primary;
}

.experience-company,
.experience-period {
    font-size: 13px;
    line-height: 18px;
    color: $gray-500;
}

.experience-period {
    display: inline-flex;
    align-items: center;
    gap: $spacer-2;
    white-space: nowrap;
}

.experience-period--current {
    color: $gray-400;
}
</style>
