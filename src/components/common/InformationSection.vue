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
      <section
        class="info-section"
        :aria-labelledby="`section-title-${index}`"
        v-for="(section, index) in sections.filter(s => s.title)"
        :key="index"
      >
        <h2 class="title" :id="`section-title-${index}`">{{ section.title }}</h2>
        <h3 class="subtitle" v-if="section.subtitle">{{ section.subtitle }}</h3>
        <p class="description" v-if="section.description">{{ section.description }}</p>
        <ul class="bullet-list" v-if="section.listItems">
          <li v-for="(item, index) in section.listItems" :key="index">{{ item }}</li>
        </ul>
      </section>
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
        id="info-card"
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
  gap: 4rem;
  margin: 1rem;
}
.info-column,
.list-column {
  flex: 1 1 auto;
  min-width: 0;
  box-sizing: border-box;
}
.title,
.description,
.bullet-list,
.info-section {
  overflow-wrap: break-word;
  word-break: break-word;
}

#info-card {
  display: flex;
  margin-top: 1rem;
  width: 100%;
  max-width: 100%;
  box-sizing: border-box;
}

.info-column {
  display: flex;
  flex: 1 1 65%;
  flex-direction: column;
  gap: 1rem;
}

.list-column {
  display: flex;
  flex: 1 1 35%;
  flex-direction: column;
  gap: 1rem;
}
.info-section {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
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
@media (max-width: 1024px) {
  .information-container {
    gap: 2rem;
  }
  .title {
    font-size: 1.75rem;
  }
}
@media (max-width: 480px) {
  .title { font-size: 1.25rem; }
  .subtitle { font-size: 1rem; }
  .bullet-list li { font-size: 0.9rem; }
}

@media (max-width: 768px) {
  .information-container {
    flex-direction: column;
    gap: 1.5rem;
    align-items: center;
  }
  .info-column,
  .list-column {
    width: 100%;
  }
  .title { font-size: 1.5rem; }
  .subtitle { font-size: 1.1rem; }
}
</style>
