import { defineStore } from 'pinia'
import { get, patch } from '@/api/api'
import { useUsersStore } from '@/stores/users'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000'
const UNLOCKED_ACHIEVEMENTS_STORAGE_KEY = 'payquest.unlockedAchievements'

export const useAchievementStore = defineStore('achievement', {
  state: () => ({
    achievements: [],
    titles: [],
    unlockedAchievements: [],
    isLoading: false,
    error: '',
  }),

  getters: {
    level() {
      return useUsersStore().level
    },
    title() {
      const xp = useUsersStore().xp

      return this.titles.reduce(
        (currentTitle, titleOption) =>
          xp >= titleOption.minimumXp ? titleOption.name : currentTitle,
        'Aprendiz',
      )
    },
    totalAchievements: (state) => state.achievements.length,
  },

  actions: {
    async loadData() {
      this.isLoading = true
      this.error = ''

      try {
        const [achievementData, titleData, progressData] = await Promise.all([
          get(API_BASE_URL, 'achievements'),
          get(API_BASE_URL, 'titles'),
          get(API_BASE_URL, 'progress/current'),
        ])
        const usersStore = useUsersStore()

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
        this.achievements = achievementData
        this.titles = titleData
        this.unlockedAchievements = progressData.unlockedAchievements
      } catch (requestError) {
        this.error =
          requestError instanceof Error
            ? requestError.message
            : 'Não foi possível carregar os dados das conquistas.'
      } finally {
        this.isLoading = false
      }
    },

    async saveProgress(progress) {
      const updatedProgress = await patch(API_BASE_URL, 'progress/current', progress)
      localStorage.setItem(
        UNLOCKED_ACHIEVEMENTS_STORAGE_KEY,
        JSON.stringify(updatedProgress.unlockedAchievements),
      )
      this.unlockedAchievements = updatedProgress.unlockedAchievements
    },

    async addXp(amount) {
      await useUsersStore().addXp(amount)
    },

    async unlockAchievement(id) {
      if (!this.unlockedAchievements.includes(id)) {
        await this.saveProgress({
          unlockedAchievements: [...this.unlockedAchievements, id],
        })
      }
    },
  },
})
