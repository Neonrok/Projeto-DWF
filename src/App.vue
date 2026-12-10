<script setup>
import { onMounted } from 'vue'
import { RouterLink, RouterView } from 'vue-router'
import { useAchievementStore } from '@/stores/achivement'
import { useUsersStore } from '@/stores/users'

const usersStore = useUsersStore()
const achievementStore = useAchievementStore()

onMounted(async () => {
  await usersStore.getUser()
  await achievementStore.loadData()
})
</script>

<template>
  <div class="wrap">
    <header class="nav">
      <RouterLink class="logo d" :to="{ name: 'Home' }">PAYQUEST</RouterLink>
      <nav class="links" aria-label="Navegação principal">
        <RouterLink :to="{ name: 'Home' }">Início</RouterLink>
        <RouterLink :to="{ name: 'profileForm' }">Perfil de risco</RouterLink>
        <RouterLink :to="{ name: 'market' }">Mercado Real</RouterLink>
        <RouterLink :to="{ name: 'conquistas' }">Conquistas</RouterLink>
      </nav>
      <RouterLink :to="{ name: 'profile' }">Perfil do utilizador</RouterLink>
    </header>
    <RouterView />
  </div>
</template>
