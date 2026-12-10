<template>
  <main>
    <p v-if="isLoading" class="msg" role="status">A carregar conquistas...</p>
    <p v-else-if="error" class="warn" role="alert">{{ error }}</p>

    <template v-else>
      <section class="sec">
        <span class="tag">O teu progresso</span>
        <h1 class="d">Conquistas</h1>

        <div class="stats">
          <div class="st"><span class="mut">XP Total</span><b>{{ xp }}</b></div>
          <div class="st"><span class="mut">Nível</span><b>{{ level }}</b></div>
          <div class="st"><span class="mut">Título</span><b>{{ title }}</b></div>
          <div class="st">
            <span class="mut">Insígnias</span>
            <b>{{ unlockedAchievements.length }}/{{ totalAchievements }}</b>
          </div>
        </div>
      </section>

      <section class="sec">
        <div class="sechead">
          <div>
            <h2 class="d">Insígnias</h2>
            <p class="mut">Cada conquista tem um objetivo e uma raridade.</p>
          </div>
        </div>

        <div class="bgrid">
          <article
            v-for="achievement in achievements"
            :key="achievement.id"
            class="card bc"
            :class="{ off: !unlockedAchievements.includes(achievement.id) }"
          >
            <span
              class="tag"
              :class="{ line: !unlockedAchievements.includes(achievement.id) }"
            >
              {{
                unlockedAchievements.includes(achievement.id)
                  ? 'Desbloqueada'
                  : 'Por desbloquear'
              }}
            </span>
            <h3 class="d">{{ achievement.name }}</h3>
            <span class="tag line">{{ achievement.rarity }}</span>
            <p>{{ achievement.description }}</p>
          </article>
        </div>
      </section>

      <section class="sec">
        <div class="sechead">
          <div>
            <h2 class="d">Títulos</h2>
            <p class="mut">O título muda de acordo com o XP total acumulado.</p>
          </div>
        </div>

        <div class="ladder">
          <div
            v-for="titleOption in titles"
            :key="titleOption.name"
            :class="{ on: titleOption.name === title }"
          >
            <b>{{ titleOption.name }}</b>
            {{ titleOption.minimumXp }} XP
            <span v-if="titleOption.name === title"> · atual</span>
          </div>
        </div>
      </section>
    </template>
  </main>
</template>

<script setup>
import { storeToRefs } from 'pinia'
import { useAchievementStore } from '@/stores/achivement'
import { useUsersStore } from '@/stores/users'

const achievementStore = useAchievementStore()
const usersStore = useUsersStore()
const {
  achievements,
  titles,
  unlockedAchievements,
  title,
  totalAchievements,
  isLoading,
  error,
} = storeToRefs(achievementStore)
const { xp, level } = storeToRefs(usersStore)
</script>
