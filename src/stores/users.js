import { defineStore } from 'pinia'
import { del, get, patch, post } from '@/api/api'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000'
const USERS_ENDPOINT = 'users'
const SESSION_STORAGE_KEY = 'payquest.userId'
const INVALID_CREDENTIALS_MESSAGE = 'Algo nas informações recebidas está errado.'

async function hashPassword(password, saltHex) {
  const salt = saltHex
    ? Uint8Array.from(saltHex.match(/.{2}/g), (byte) => Number.parseInt(byte, 16))
    : crypto.getRandomValues(new Uint8Array(16))
  const saltValue = Array.from(salt, (byte) => byte.toString(16).padStart(2, '0')).join('')
  const passwordKey = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(password),
    'PBKDF2',
    false,
    ['deriveBits'],
  )
  const passwordHash = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', salt, iterations: 120000, hash: 'SHA-256' },
    passwordKey,
    256,
  )

  return {
    salt: saltValue,
    hash: Array.from(new Uint8Array(passwordHash), (byte) =>
      byte.toString(16).padStart(2, '0'),
    ).join(''),
  }
}

function normalizeName(name) {
  return name.trim().toLocaleLowerCase()
}

export const useUsersStore = defineStore('users', {
  state: () => ({
    user: null,
    isLoading: false,
    error: '',
    sessionReady: false,
  }),

  getters: {
    xp: (state) => Number(state.user?.xp ?? 0),
    level() {
      return Math.floor(this.xp / 100) + 1
    },
    isAuthenticated: (state) => Boolean(state.user),
  },

  actions: {
    async restoreSession() {
      const userId = localStorage.getItem(SESSION_STORAGE_KEY)
      if (!userId) return null

      const user = await this.getUser(userId)
      if (!user) {
        localStorage.removeItem(SESSION_STORAGE_KEY)
      }

      return user
    },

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

    async signUp(name, password) {
      this.isLoading = true
      this.error = ''

      try {
        const users = await get(API_BASE_URL, USERS_ENDPOINT)
        if (!Array.isArray(users)) {
          throw new Error('A API devolveu uma lista de utilizadores inválida.')
        }

        const trimmedName = name.trim()
        if (users.some((user) => normalizeName(user.name) === normalizeName(trimmedName))) {
          this.error = 'Esse nome já está a ser usado.'
          return false
        }

        const { salt, hash } = await hashPassword(password)
        this.user = await post(API_BASE_URL, USERS_ENDPOINT, {
          name: trimmedName,
          passwordSalt: salt,
          passwordHash: hash,
          photo: null,
          level: 1,
          xp: 0,
          latestAchievements: [],
        })
        localStorage.setItem(SESSION_STORAGE_KEY, this.user.id)
        return true
      } catch (requestError) {
        this.error =
          requestError instanceof Error
            ? requestError.message
            : 'Não foi possível criar a conta.'
        return false
      } finally {
        this.isLoading = false
      }
    },

    async signIn(name, password) {
      this.isLoading = true
      this.error = ''

      try {
        const users = await get(API_BASE_URL, USERS_ENDPOINT)
        if (!Array.isArray(users)) {
          throw new Error('A API devolveu uma lista de utilizadores inválida.')
        }

        const matchedUser = users.find(
          (user) => normalizeName(user.name) === normalizeName(name),
        )
        if (!matchedUser?.passwordSalt || !matchedUser.passwordHash) {
          this.error = INVALID_CREDENTIALS_MESSAGE
          return false
        }

        const { hash } = await hashPassword(password, matchedUser.passwordSalt)
        if (hash !== matchedUser.passwordHash) {
          this.error = INVALID_CREDENTIALS_MESSAGE
          return false
        }

        this.user = matchedUser
        localStorage.setItem(SESSION_STORAGE_KEY, this.user.id)
        return true
      } catch (requestError) {
        this.error =
          requestError instanceof Error
            ? requestError.message
            : 'Não foi possível iniciar sessão.'
        return false
      } finally {
        this.isLoading = false
      }
    },

    clearError() {
      this.error = ''
    },

    signOut() {
      this.user = null
      this.error = ''
      localStorage.removeItem(SESSION_STORAGE_KEY)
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
        localStorage.removeItem(SESSION_STORAGE_KEY)
      }
    },
  },
})
