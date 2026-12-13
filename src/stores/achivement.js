import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { get, patch } from '@/api/api'
import { useUsersStore } from '@/stores/users'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000'
const UNLOCKED_ACHIEVEMENTS_STORAGE_KEY = 'payquest.unlockedAchievements'

export const useAchievementStore = defineStore('achievement', () => {
  const usersStore = useUsersStore()
  const achievements = ref([])
  const titles = ref([])
  const unlockedAchievements = ref([])
  const isLoading = ref(false)
  const error = ref('')

  const level = computed(() => usersStore.level)
  const title = computed(() =>
    titles.value.reduce(
      (currentTitle, titleOption) =>
        usersStore.xp >= titleOption.minimumXp ? titleOption.name : currentTitle,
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
      if (!progressData || !Array.isArray(progressData.unlockedAchievements)) {
        throw new Error('A API devolveu dados inválidos para o progresso.')
      }
      if (!usersStore.user || usersStore.error) {
        throw new Error(usersStore.error || 'Não foi possível carregar o perfil do utilizador.')
      }

      localStorage.setItem(
        UNLOCKED_ACHIEVEMENTS_STORAGE_KEY,
        JSON.stringify(progressData.unlockedAchievements),
      )
      achievements.value = achievementData
      titles.value = titleData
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
    localStorage.setItem(
      UNLOCKED_ACHIEVEMENTS_STORAGE_KEY,
      JSON.stringify(updatedProgress.unlockedAchievements),
    )
    unlockedAchievements.value = updatedProgress.unlockedAchievements
  }

  async function addXp(amount) {
    await usersStore.addXp(amount)
  }

  async function unlockAchievement(id) {
    if (!unlockedAchievements.value.includes(id)) {
      await saveProgress({
        unlockedAchievements: [...unlockedAchievements.value, id],
      })
    }
  }

  return {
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
