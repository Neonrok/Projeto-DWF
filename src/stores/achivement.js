import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { get, patch } from '@/api/api'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000'

export const useAchievementStore = defineStore('achievement', () => {
  const xp = ref(0)
  const achievements = ref([])
  const titles = ref([])
  const unlockedAchievements = ref([])
  const isLoading = ref(false)
  const error = ref('')

  const level = computed(() => Math.floor(xp.value / 100) + 1)
  const title = computed(() =>
    titles.value.reduce(
      (currentTitle, titleOption) =>
        xp.value >= titleOption.minimumXp ? titleOption.name : currentTitle,
      'Aprendiz',
    ),
  )
  const totalAchievements = computed(() => achievements.value.length)

  async function loadData() {
    isLoading.value = true
    error.value = ''

    try {
      const [achievementData, titleData, progressData] = await Promise.all([
        get(API_BASE_URL, 'achievements'),
        get(API_BASE_URL, 'titles'),
        get(API_BASE_URL, 'progress/current'),
      ])

      if (!Array.isArray(achievementData) || !Array.isArray(titleData)) {
        throw new Error('A API devolveu dados inválidos para conquistas ou títulos.')
      }
      if (
        !progressData ||
        !Number.isFinite(Number(progressData.xp)) ||
        !Array.isArray(progressData.unlockedAchievements)
      ) {
        throw new Error('A API devolveu dados inválidos para o progresso.')
      }

      achievements.value = achievementData
      titles.value = titleData
      xp.value = Number(progressData.xp)
      unlockedAchievements.value = progressData.unlockedAchievements
    } catch (requestError) {
      error.value =
        requestError instanceof Error
          ? requestError.message
          : 'Não foi possível carregar os dados das conquistas.'
    } finally {
      isLoading.value = false
    }
  }

  async function saveProgress(progress) {
    const updatedProgress = await patch(API_BASE_URL, 'progress/current', progress)
    xp.value = Number(updatedProgress.xp)
    unlockedAchievements.value = updatedProgress.unlockedAchievements
  }

  async function addXp(amount) {
    const updatedXp = xp.value + Number(amount)
    await saveProgress({ xp: updatedXp, unlockedAchievements: unlockedAchievements.value })
  }

  async function unlockAchievement(id) {
    if (!unlockedAchievements.value.includes(id)) {
      await saveProgress({
        xp: xp.value,
        unlockedAchievements: [...unlockedAchievements.value, id],
      })
    }
  }

  return {
    xp,
    achievements,
    titles,
    unlockedAchievements,
    level,
    title,
    totalAchievements,
    isLoading,
    error,
    loadData,
    addXp,
    unlockAchievement,
  }
})
