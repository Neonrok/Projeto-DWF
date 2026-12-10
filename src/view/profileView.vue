<template>
  <main>
    <p v-if="isLoading" class="msg" role="status">A carregar perfil...</p>
    <p v-else-if="error" class="warn" role="alert">{{ error }}</p>

    <section v-else-if="user" class="sec">
      <h1 class="d">Perfil do utilizador</h1>

      <div class="grid gA">
        <div class="photo-placeholder" aria-label="Espaço reservado para fotografia">
          Fotografia
        </div>
        <div class="card">
          <h2 class="d">{{ user.name }}</h2>
          <p>Nível <strong>{{ level }}</strong></p>
          <p>XP <strong>{{ xp }}</strong></p>
        </div>
      </div>

      <section class="sec">
        <div class="sechead">
          <div><h2 class="d">Últimas conquistas alcançadas</h2></div>
        </div>
        <div v-if="user.latestAchievements.length" class="grid gA">
          <article
            v-for="achievement in user.latestAchievements"
            :key="achievement.id"
            class="card"
          >
            {{ achievement.name }}
          </article>
        </div>
        <p v-else class="msg">Ainda não há conquistas alcançadas.</p>
      </section>
    </section>
  </main>
</template>

<script setup>
import { storeToRefs } from 'pinia'
import { useUsersStore } from '@/stores/users'

const usersStore = useUsersStore()
const { user, xp, level, isLoading, error } = storeToRefs(usersStore)
</script>

<style scoped>
.photo-placeholder {
  display: grid;
  width: 120px;
  aspect-ratio: 1;
  place-items: center;
  border: 1px dashed var(--mute);
  border-radius: 50%;
  color: var(--mute);
}
</style>
