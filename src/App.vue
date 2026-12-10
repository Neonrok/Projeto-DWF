<script>
import { RouterLink, RouterView } from 'vue-router'

export default {
  components: { RouterLink, RouterView },
}
</script>

<template>
  <header>
    <nav>
      <RouterLink :to="{ name: 'Home' }">Inicio</RouterLink>
      <RouterLink :to="{ name: 'profileForm' }">Perfil de Risco</RouterLink>
      <RouterLink :to="{ name: 'market' }">Mercado Real</RouterLink>
      <RouterLink :to="{ name: 'conquistas' }">Conquistas</RouterLink>
    </nav>
  </header>
  <RouterView />
</template>

<style></style>
