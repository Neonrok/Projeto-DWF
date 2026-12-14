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
          <p>
            Nível <strong>{{ level }}</strong>
          </p>
          <p>
            XP <strong>{{ xp }}</strong>
          </p>
        </div>
      </div>

      <button class="btn ghost" type="button" @click="logout">Terminar sessão</button>

      <section class="sec">
        <div class="sechead">
          <div><h2 class="d">Últimas conquistas alcançadas</h2></div>
        </div>
        <p v-if="achievementsLoading" class="msg" role="status">A carregar conquistas...</p>
        <p v-else-if="achievementsError" class="warn" role="alert">
          {{ achievementsError }}
        </p>
        <div v-else-if="unlockedAchievementDetails.length" class="grid gA">
          <article
            v-for="achievement in unlockedAchievementDetails"
            :key="achievement.id"
            class="card"
          >
            <h3 class="d">{{ achievement.name }}</h3>
            <p>{{ achievement.description }}</p>
            <span class="tag line">{{ achievement.rarity }}</span>
          </article>
        </div>
        <p v-else class="msg">Não tens nenhuma conquista desbloqueada.</p>
      </section>
    </section>
  </main>
</template>

<script>
import { mapActions, mapState } from 'pinia'
import { useAchievementStore } from '@/stores/achivement'
import { useUsersStore } from '@/stores/users'

export default {
  computed: {
    ...mapState(useUsersStore, ['user', 'xp', 'level', 'isLoading', 'error']),
    ...mapState(useAchievementStore, {
      achievements: 'achievements',
      unlockedAchievements: 'unlockedAchievements',
      achievementsLoading: 'isLoading',
      achievementsError: 'error',
    }),
    unlockedAchievementDetails() {
      const achievementsById = new Map(
        this.achievements.map((achievement) => [achievement.id, achievement]),
      )

      return this.unlockedAchievements
        .slice()
        .reverse()
        .map((id) => achievementsById.get(id))
        .filter(Boolean)
    },
  },
  methods: {
    ...mapActions(useUsersStore, ['signOut']),
    async logout() {
      this.signOut()
      await this.$router.push({ name: 'Home' })
    },
  },
}
</script>
