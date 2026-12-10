import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { del, get, patch, post } from '@/api/api'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000'
const USERS_ENDPOINT = 'users'

export const useUsersStore = defineStore('users', () => {
  const user = ref(null)
  const isLoading = ref(false)
  const error = ref('')

  const xp = computed(() => Number(user.value?.xp ?? 0))
  const level = computed(() => Math.floor(xp.value / 100) + 1)

  async function getUser(id = 'current') {
    isLoading.value = true
    error.value = ''

    try {
      user.value = await get(API_BASE_URL, `${USERS_ENDPOINT}/${id}`)
      return user.value
    } catch (requestError) {
      error.value =
        requestError instanceof Error
          ? requestError.message
          : 'Não foi possível carregar o perfil do utilizador.'
    } finally {
      isLoading.value = false
    }
  }

  async function postUser(userData) {
    return post(API_BASE_URL, USERS_ENDPOINT, userData)
  }

  async function patchUser(id, userData) {
    const updatedUser = await patch(API_BASE_URL, `${USERS_ENDPOINT}/${id}`, userData)
    if (String(user.value?.id) === String(id)) {
      user.value = updatedUser
    }
    return updatedUser
  }

  async function addXp(amount) {
    if (!user.value) {
      throw new Error('O perfil do utilizador ainda não foi carregado.')
    }

    const updatedXp = xp.value + Number(amount)
    return patchUser(user.value.id, {
      xp: updatedXp,
      level: Math.floor(updatedXp / 100) + 1,
    })
  }

  async function deleteUser(id) {
    await del(API_BASE_URL, `${USERS_ENDPOINT}/${id}`)
    if (String(user.value?.id) === String(id)) {
      user.value = null
    }
  }

  return {
    user,
    xp,
    level,
    isLoading,
    error,
    getUser,
    postUser,
    patchUser,
    addXp,
    deleteUser,
  }
})
