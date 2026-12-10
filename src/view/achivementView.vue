<template>
  <main class="achievements-page">
    <p v-if="isLoading" role="status">A carregar conquistas...</p>
    <p v-else-if="error" role="alert">{{ error }}</p>

    <template v-else>
      <section>
        <p class="eyebrow">O teu progresso</p>
        <h1>CONQUISTAS</h1>

        <div class="stats">
          <p>XP Total <strong>{{ xp }}</strong></p>
          <p>Nível <strong>{{ level }}</strong></p>
          <p>Título <strong>{{ title }}</strong></p>
          <p>
            Insígnias
            <strong>{{ unlockedAchievements.length }}/{{ totalAchievements }}</strong>
          </p>
        </div>
      </section>

      <section>
        <h2>Insígnias</h2>
        <p>Cada conquista tem um objetivo e uma raridade.</p>

        <div class="achievements-grid">
          <article
            v-for="achievement in achievements"
            :key="achievement.id"
            class="achievement-card"
            :class="{ unlocked: unlockedAchievements.includes(achievement.id) }"
          >
            <span class="status" aria-hidden="true">
              {{ unlockedAchievements.includes(achievement.id) ? '✓' : '?' }}
            </span>
            <h3>{{ achievement.name }}</h3>
            <span class="rarity">{{ achievement.rarity }}</span>
            <p>{{ achievement.description }}</p>
          </article>
        </div>
      </section>

      <section>
        <h2>Títulos</h2>
        <p>O título muda de acordo com o XP total acumulado.</p>

        <div class="titles-list">
          <article
            v-for="titleOption in titles"
            :key="titleOption.name"
            class="title-card"
            :class="{ current: titleOption.name === title }"
          >
            <strong>{{ titleOption.name }}</strong>
            <span>{{ titleOption.minimumXp }} XP</span>
            <span v-if="titleOption.name === title">Título atual</span>
          </article>
        </div>
      </section>
    </template>
  </main>
</template>

<script setup>
import { onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useAchievementStore } from '@/stores/achivement'

const achievementStore = useAchievementStore()
const {
  xp,
  achievements,
  titles,
  unlockedAchievements,
  level,
  title,
  totalAchievements,
  isLoading,
  error,
} = storeToRefs(achievementStore)

onMounted(() => {
  achievementStore.loadData()
})
</script>

<style scoped>
.achievements-page {
  max-width: 1100px;
  margin: 0 auto;
  padding: 32px 20px 64px;
}

.achievements-page section + section {
  margin-top: 48px;
}

.eyebrow {
  font-weight: 700;
  text-transform: uppercase;
}

.stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 12px;
  margin-top: 20px;
}

.stats p {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin: 0;
  padding: 16px;
  border: 1px solid #d9d9d9;
  border-radius: 8px;
}

.achievements-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 16px;
  margin-top: 20px;
}

.achievement-card,
.title-card {
  border: 1px solid #d9d9d9;
  border-radius: 8px;
  padding: 18px;
}

.achievement-card {
  opacity: 0.55;
}

.achievement-card.unlocked {
  opacity: 1;
  border-color: #b5a100;
}

.status {
  display: grid;
  width: 48px;
  height: 48px;
  place-items: center;
  border: 1px solid currentColor;
  border-radius: 50%;
  font-weight: 700;
}

.rarity {
  display: inline-block;
  margin-top: 8px;
  font-size: 0.8rem;
  font-weight: 700;
}

.titles-list {
  display: grid;
  gap: 10px;
  margin-top: 20px;
}

.title-card {
  display: grid;
  grid-template-columns: 1fr auto auto;
  align-items: center;
  gap: 16px;
}

.title-card.current {
  border: 2px solid #b5a100;
  background: #fffbea;
}

@media (max-width: 600px) {
  .title-card {
    grid-template-columns: 1fr;
  }
}
</style>
