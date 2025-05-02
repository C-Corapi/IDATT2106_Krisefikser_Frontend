<script setup lang="ts">
defineProps<{
  sections: {
    title: string
    subtitle?: string
    listItems?: string[]
    description?: string
  }[]
}>()
</script>

<template>
  <div class="information-container">
    <div
      class="info-section"
      v-for="(section, index) in sections.filter(s => s.title)"
      :key="index"
    >
      <p class="title">{{ section.title }}</p>
      <p class="subtitle" v-if="section.subtitle">{{ section.subtitle }}</p>

      <ul class="bullet-list" v-if="section.listItems?.length">
        <li v-for="(item, index) in section.listItems" :key="index">{{ item }}</li>
      </ul>

      <p class="description" v-if="section.description">{{ section.description }}</p>
    </div>
  </div>
</template>

<style scoped>
.information-container {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: flex-start;
  text-align: left;
  gap: 1rem;
  width: 80%;
}

.info-section {
  margin: 1rem;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: flex-start;
  text-align: left;
}

.title {
  font-weight: bold;
  color: var(--color-orange);
  font-size: 2rem;
  margin: 1rem 0 1rem 0;
}

.subtitle {
  color: var(--color-blue);
}

.description {
  color: var(--color-blue);
  margin: 1rem 0 1rem 0;
}

.bullet-list {
  list-style-type: disc;
  padding-left: 1.5rem;
  margin-top: 0.5rem;
}

.bullet-list li {
  color: var(--color-blue);
  margin-bottom: 0.5rem;
  line-height: 1.4;
}
</style>
