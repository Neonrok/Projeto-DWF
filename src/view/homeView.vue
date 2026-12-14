<template>
  <main id="main">
    <section class="sec home-hero">
      <span class="tag">TEMPORADA 1 · PRIMEIRO EMPREGO</span>
      <h1 class="d">Ganhaste o primeiro salário.<br /><em>E agora?</em></h1>
      <p class="sub">
        O PayQuest ensina-te a decidir entre gastar, poupar e investir. Descobre o teu perfil de
        risco, explora preços reais de cripto e ações e ganha XP a cada decisão informada.
      </p>
      <p class="home-actions">
        <RouterLink class="btn" :to="{ name: 'profileForm' }">
          Descobrir o meu perfil
        </RouterLink>
        <RouterLink class="btn ghost" :to="{ name: 'market' }">
          Ver o Mercado Real
        </RouterLink>
      </p>
    </section>

    <section class="sec" aria-labelledby="how-it-works">
      <div class="sechead">
        <div>
          <h2 class="d" id="how-it-works">Como funciona</h2>
          <div class="mut">Quatro passos. Repete-os sempre que quiseres.</div>
        </div>
      </div>
      <div class="steps">
        <article class="card">
          <h3 class="d">Mede o risco</h3>
          <p>Cinco perguntas definem o teu perfil: conservador, moderado ou agressivo.</p>
        </article>
        <article class="card">
          <h3 class="d">Explora o mercado</h3>
          <p>Gráficos de velas, volume e comparação de cripto, ações e ETF com dados reais.</p>
        </article>
        <article class="card">
          <h3 class="d">Monta uma carteira</h3>
          <p>Escolhe pesos e vê o risco, a queda máxima e o retorno do histórico real.</p>
        </article>
        <article class="card">
          <h3 class="d">Sobe de nível</h3>
          <p>Cada leitura, resposta certa e boa decisão dá XP e desbloqueia insígnias.</p>
        </article>
      </div>
    </section>

    <section class="sec" aria-labelledby="where-to-start">
      <div class="sechead">
        <div>
          <h2 class="d" id="where-to-start">Por onde começar</h2>
          <div class="mut">O progresso fica guardado no teu navegador.</div>
        </div>
      </div>
      <div class="grid gA">
        <RouterLink class="card link" :to="{ name: 'profileForm' }">
          <span class="tag">+30 XP</span>
          <h3 class="d">Perfil de risco</h3>
          <p>Questionário de 5 perguntas e quatro perguntas de literacia financeira.</p>
        </RouterLink>
        <RouterLink class="card link" :to="{ name: 'market' }">
          <span class="tag">Dados reais</span>
          <h3 class="d">Mercado Real</h3>
          <p>Preços em tempo real de cripto e ações, comparador e simulador de carteira.</p>
        </RouterLink>
        <RouterLink class="card link" :to="{ name: 'conquistas' }">
          <span class="tag line">5 insígnias</span>
          <h3 class="d">Conquistas</h3>
          <p>O teu nível, o título e as insígnias que já desbloqueaste.</p>
        </RouterLink>
      </div>
    </section>

    <section class="sec">
      <div class="band">
        <div>
          <h2 class="d">Pronto para decidir melhor?</h2>
          <p>Começa pelo teste de risco. Demora cerca de um minuto.</p>
        </div>
        <RouterLink class="btn" :to="{ name: 'profileForm' }">Começar agora</RouterLink>
      </div>
    </section>

    <footer>
      PayQuest · Projeto de Gamificação e Narrativas Interativas · Conteúdo educativo, não é
      aconselhamento financeiro.
    </footer>
  </main>
</template>
