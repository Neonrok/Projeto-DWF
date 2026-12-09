<template>
  <div>
    <p>o teu progresso</p>
    <h1>CONQUISTAS</h1>
    <div>
      <p>XP Total {{ xp }}</p>
      <p>Nível {{ nivel }}</p>
      <p>Titulo {{ titulo }}</p>
      <p>insignias {{ insignias }}/{{ totalInsignias }}</p>
      <p>Artigos Lidos {{ artigos }}/{{ totalArtigos }}</p>
      <p>Perfil de risco {{ perfil }}</p>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      xp: 0,
      nivel: 1,
      titulo: 'Aprendiz',
      insignias: 0,
      totalInsignias: 0,
      artigos: 0,
      totalArtigos: 0,
      perfil: 'por defenir',
    }
  },
}
</script>
