import { defineStore } from 'pinia'
import { del, get, patch, post } from '@/api/api'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000'
const USERS_ENDPOINT = 'users'

export const useUsersStore = defineStore('users', {
  state: () => ({
    user: null,
    isLoading: false,
    error: '',
  }),

  getters: {
    xp: (state) => Number(state.user?.xp ?? 0),
    level() {
      return Math.floor(this.xp / 100) + 1
    },
  },

  actions: {
    async getUser(id = 'current') {
      this.isLoading = true
      this.error = ''

      try {
        this.user = await get(API_BASE_URL, `${USERS_ENDPOINT}/${id}`)
        return this.user
      } catch (requestError) {
        this.error =
          requestError instanceof Error
            ? requestError.message
            : 'Não foi possível carregar o perfil do utilizador.'
      } finally {
        this.isLoading = false
      }
    },

    async postUser(userData) {
      return post(API_BASE_URL, USERS_ENDPOINT, userData)
    },

    async patchUser(id, userData) {
      const updatedUser = await patch(API_BASE_URL, `${USERS_ENDPOINT}/${id}`, userData)
      if (String(this.user?.id) === String(id)) {
        this.user = updatedUser
      }
      return updatedUser
    },

    async addXp(amount) {
      if (!this.user) {
        throw new Error('O perfil do utilizador ainda não foi carregado.')
      }

      const updatedXp = this.xp + Number(amount)
      return this.patchUser(this.user.id, {
        xp: updatedXp,
        level: Math.floor(updatedXp / 100) + 1,
      })
    },

    async deleteUser(id) {
      await del(API_BASE_URL, `${USERS_ENDPOINT}/${id}`)
      if (String(this.user?.id) === String(id)) {
        this.user = null
      }
    },
  },
})
