<script setup lang="ts">
import { ref } from 'vue';

// Placeholder values for the preparedness categories
const matDrikkePercentage = ref(75); // Placeholder for "Mat & Drikke"
const utstyrPercentage = ref(50);    // Placeholder for "Utstyr"
const infoPercentage = ref(80);      // Placeholder for "Info"
const quizPercentage = ref(60);      // Placeholder for "Quiz"

// Overall preparedness (combining categories)
const overallPercentage = ref(66);   // Placeholder for overall preparedness
</script>

<template>
  <div class="preparedness-container">
    <h3>Preparedness Tracker</h3>

    <!-- Mat & Drikke Category -->
    <div class="category">
      <p class="category-title">
        Mat & Drikke
        <span class="percentage">{{ matDrikkePercentage }}%</span>
      </p>
      <div class="progress-bar">
        <div :style="{ width: matDrikkePercentage + '%' }" class="progress"></div>
      </div>
    </div>

    <!-- Utstyr Category -->
    <div class="category">
      <p class="category-title">
        Utstyr
        <span class="percentage">{{ utstyrPercentage }}%</span>
      </p>
      <div class="progress-bar">
        <div :style="{ width: utstyrPercentage + '%' }" class="progress"></div>
      </div>
    </div>

    <!-- Quiz Category -->
    <div class="category">
      <p class="category-title">
        Quiz
        <span class="percentage">{{ quizPercentage }}%</span>
      </p>
      <div class="progress-bar">
        <div :style="{ width: quizPercentage + '%' }" class="progress"></div>
      </div>
    </div>

    <!-- Overall Preparedness -->
    <div class="overall">
      <p class="overall-title">Overall Preparedness</p>
      <div class="progress-bar">
        <div :style="{ width: overallPercentage + '%' }" class="progress"></div>
      </div>
      <p class="percentage overall">{{ overallPercentage }}%</p>
    </div>
  </div>
</template>

<style scoped>
.preparedness-container {
  width: 100%;
  background-color: var(--color-background-soft);
}

h3 {
  text-align: center;
}

.category {
  margin-bottom: 2rem;
}

.category-title {
  font-size: 1.2rem;
  font-weight: bold;
  display: flex;
  justify-content: space-between;  /* Space between title and percentage */
  align-items: center;
}

.progress-bar {
  width: 100%;
  background-color: var(--color-background-mute);
  border-radius: 8px;
  border: 1px solid var(--color-border);
  height: 20px;
  margin-bottom: 5px;
}

.progress {
  background-color: #4caf50; /* Green progress bar */
  height: 100%;
  border-radius: 8px;
}

.percentage {
  font-size: 1rem;
}

.percentage.overall {
  font-size: 1.5rem;
  font-weight: bold;
  margin-top: 10px;
}

.overall {
  margin-top: 1.5rem;
  text-align: center;
}

.overall-title {
  border-top: 2px solid var(--color-border);
  padding-top: 10px;
  font-size: 1.4rem;
  font-weight: bold;
  margin-bottom: 10px;
}
</style>

