<script setup>
import { onMounted, ref } from 'vue'
import { RouterLink, RouterView } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useAchievementStore } from '@/stores/achivement'
import { useUsersStore } from '@/stores/users'
import LogSigIn from '@/view/logSigIn.vue'

const usersStore = useUsersStore()
const achievementStore = useAchievementStore()
const { user, sessionReady } = storeToRefs(usersStore)
const { level } = storeToRefs(usersStore)

const isLoginOpen = ref(false)

onMounted(async () => {
  await usersStore.restoreSession()
  if (usersStore.user) {
    await achievementStore.loadData()
  }
  sessionReady.value = true
})

function openLogin() {
  usersStore.clearError()
  isLoginOpen.value = true
}

function closeLogin() {
  isLoginOpen.value = false
}

async function loadAchievements() {
  await achievementStore.loadData()
  closeLogin()
}
</script>

<template>
  <div class="app-shell" :class="{ 'is-blurred': isLoginOpen }">
    <p v-if="!sessionReady" class="msg" role="status">A carregar...</p>
    <div v-else class="wrap">
      <header class="nav">
        <RouterLink class="logo d" :to="{ name: 'Home' }">PAYQUEST</RouterLink>
        <nav class="links" aria-label="Navegação principal">
          <RouterLink :to="{ name: 'Home' }">Início</RouterLink>
          <RouterLink :to="{ name: 'profileForm' }">Perfil de risco</RouterLink>
          <RouterLink :to="{ name: 'market' }">Mercado Real</RouterLink>
          <RouterLink :to="{ name: 'conquistas' }">Conquistas</RouterLink>
        </nav>

        <RouterLink
          v-if="user"
          class="account-link"
          :to="{ name: 'profile' }"
          :aria-label="`${user.name} nível ${level}`"
        >
          <img v-if="user.photo" class="account-avatar" :src="user.photo" alt="" />
          <span
            v-else
            class="photo-placeholder account-avatar-placeholder"
            aria-label="Espaço reservado para fotografia"
            >Fotografia</span
          >
          <span class="account-info">
            <strong>{{ user.name }}</strong>
            <small>Nível {{ level }}</small>
          </span>
        </RouterLink>
        <div v-else class="login-link" :to="{ name: 'profile' }" @click.prevent="openLogin">
          LogIn
        </div>
      </header>
      <RouterView />
    </div>
  </div>

  <div
    v-if="isLoginOpen"
    class="login-overlay"
    role="presentation"
    @click.self="closeLogin"
    @keydown.esc="closeLogin"
  >
    <LogSigIn @authenticated="loadAchievements" @close="closeLogin" />
  </div>
</template>

<style scoped>
.app-shell {
  min-height: 100vh;
  transition: filter 0.2s ease;
}

.app-shell.is-blurred {
  filter: blur(5px);
  pointer-events: none;
  user-select: none;
}

.account-link {
  display: flex;
  align-items: center;
  gap: 10px;
  color: inherit;
  text-decoration: none;
}

.account-avatar,
.photo-placeholder.account-avatar-placeholder {
  width: 44px;
  height: 44px;
  flex: 0 0 44px;
  border-radius: 50%;
}

.account-avatar {
  object-fit: cover;
}

.photo-placeholder.account-avatar-placeholder {
  overflow: hidden;
  font-size: 8px;
  text-align: center;
}

.account-info {
  display: grid;
  line-height: 1.3;
}

.account-info small {
  color: var(--mute);
}

.login-link {
  padding: 8px 18px;
  border: 1px solid var(--red);
  border-radius: 8px;
  background: var(--red);
  color: #fff;
  font-weight: 700;
  text-decoration: none;
}

.login-overlay {
  position: fixed;
  z-index: 100;
  display: grid;
  overflow-y: auto;
  place-items: center;
  padding: 24px;
  background: rgb(10 10 10 / 24%);
  backdrop-filter: blur(5px);
  inset: 0;
}

@media (prefers-reduced-motion: reduce) {
  .app-shell {
    transition: none;
  }
}
</style>
