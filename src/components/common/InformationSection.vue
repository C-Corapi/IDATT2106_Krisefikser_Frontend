<script setup lang="ts">
  import InformationCard from '@/components/common/InformationCard.vue'

  defineProps<{
    sections: {
      title: string
      subtitle?: string
      description?: string
      listItems?: string[]
    }[]

    listTitle?: string
    listSubtitle?: string
    listItems?: string[]

    infoCard?: {
      title: string
      description: string
      link: string
    }
  }>()
</script>

<template>
  <div class="information-container">
    <div class="info-column">
      <div
        class="info-section"
        v-for="(section, index) in sections.filter(s => s.title)"
        :key="index"
      >
        <p class="title">{{ section.title }}</p>
        <p class="subtitle" v-if="section.subtitle">{{ section.subtitle }}</p>
        <p class="description" v-if="section.description">{{ section.description }}</p>
        <ul class="bullet-list" v-if="section.listItems">
          <li v-for="(item, index) in section.listItems" :key="index">{{ item }}</li>
        </ul>
      </div>
    </div>
    <div class="list-column" v-if="listTitle">
      <div class="info-section">
        <p class="title">{{ listTitle }}</p>
        <p class="subtitle" v-if="listSubtitle">{{ listSubtitle }}</p>
        <ul class="bullet-list">
          <li v-for="(item, index) in listItems" :key="index">{{ item }}</li>
        </ul>
      </div>
      <InformationCard
        v-if="infoCard"
        v-bind="infoCard"
        :title="infoCard.title"
        :description="infoCard.description"
        :link="infoCard.link"
      />
    </div>
  </div>
</template>

<style scoped>
.title {
  font-weight: bold;
  color: var(--color-orange);
  font-size: 2rem;
  margin: 1rem 0 1rem 0;
}

.description {
  margin: 1rem 0 1rem 0;
}
.information-container {
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  justify-content: flex-start;
  text-align: left;
  gap: 4rem;
}
.info-column {
  display: flex;
  flex: 1 1 65%;
  flex-direction: column;
  align-items: flex-start;
  justify-content: flex-start;
  text-align: left;
  margin: 1rem;
}
.list-column {
  display: flex;
  flex: 1 1 35%;
  flex-direction: column;
  align-items: flex-start;
  justify-content: flex-start;
  text-align: left;
  margin: 1rem;
}
.info-section {
  margin: 1rem;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: flex-start;
  text-align: left;
}
.bullet-list {
  list-style-type: disc;
  padding-left: 1.5rem;
  margin-top: 0.5rem;
}

.bullet-list li {
  margin-bottom: 0.5rem;
  line-height: 1.4;
}
</style>
