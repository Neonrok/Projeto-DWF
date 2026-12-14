<template>
  <main class="auth-page">
    <section class="auth-card" role="dialog" aria-modal="true" aria-labelledby="auth-title">
      <button class="close-button" type="button" aria-label="Fechar" @click="$emit('close')">
        &times;
      </button>
      <span class="tag">PAYQUEST</span>
      <h1 id="auth-title" class="d">{{ isSignUp ? 'Criar conta' : 'Iniciar sessão' }}</h1>
      <p class="mut">
        {{ isSignUp ? 'Cria uma conta para guardar o teu progresso.' : 'Entra na tua conta.' }}
      </p>

      <form @submit.prevent="submit">
        <label for="auth-name">Nome</label>
        <input
          id="auth-name"
          v-model.trim="name"
          name="name"
          type="text"
          autocomplete="username"
          required
        />

        <label for="auth-password">Palavra-passe</label>
        <input
          id="auth-password"
          v-model="password"
          name="password"
          type="password"
          :autocomplete="isSignUp ? 'new-password' : 'current-password'"
          required
        />

        <p v-if="error" class="warn" role="alert">{{ error }}</p>

        <button class="submit-button" type="submit" :disabled="isLoading">
          {{ isLoading ? 'A processar...' : 'Submit' }}
        </button>
      </form>

      <button class="mode-button" type="button" @click="toggleMode">
        {{
          isSignUp
            ? 'Já tens uma conta? Inicia sessão'
            : 'Ainda não tens conta? Cria uma'
        }}
      </button>
    </section>
  </main>
</template>

<script>
import { mapActions, mapState } from 'pinia'
import { useUsersStore } from '@/stores/users'

export default {
  emits: ['authenticated', 'close'],

  data() {
    return {
      isSignUp: false,
      name: '',
      password: '',
    }
  },

  computed: {
    ...mapState(useUsersStore, ['error', 'isLoading']),
  },

  methods: {
    ...mapActions(useUsersStore, ['signIn', 'signUp', 'clearError']),

    async submit() {
      const authenticated = this.isSignUp
        ? await this.signUp(this.name, this.password)
        : await this.signIn(this.name, this.password)

      if (authenticated) this.$emit('authenticated')
    },

    toggleMode() {
      this.isSignUp = !this.isSignUp
      this.clearError()
      this.password = ''
    },
  },
}
</script>

<style scoped>
.auth-page {
  display: grid;
  width: 100%;
  min-height: 0;
  place-items: center;
}

.auth-card {
  position: relative;
  width: min(100%, 440px);
  padding: 32px;
  border: 1px solid var(--line);
  border-radius: 18px;
  background: var(--card);
  box-shadow: 0 24px 80px rgb(0 0 0 / 35%);
}

.close-button {
  position: absolute;
  top: 12px;
  right: 14px;
  border: 0;
  background: transparent;
  color: var(--mute);
  font-size: 28px;
  line-height: 1;
  cursor: pointer;
}

.auth-card h1 {
  font-size: clamp(36px, 8vw, 56px);
}

.auth-card form {
  display: grid;
  gap: 10px;
  margin-top: 24px;
}

.auth-card label {
  font-weight: 600;
}

.auth-card input {
  width: 100%;
  margin-bottom: 10px;
  padding: 12px 14px;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: var(--bg);
  color: var(--ink);
  font: inherit;
}

.submit-button {
  padding: 12px 16px;
  border: 1px solid var(--red);
  border-radius: 8px;
  background: var(--red);
  color: #fff;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
}

.submit-button:disabled {
  cursor: wait;
  opacity: 0.6;
}

.mode-button {
  margin-top: 18px;
  padding: 0;
  border: 0;
  background: none;
  color: var(--ink);
  font: inherit;
  text-decoration: underline;
  cursor: pointer;
}
</style>
