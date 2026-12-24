<!-- Page for user Game Page -->
<template>
  <main>
    <PageRibbon text="Games!" />
    <div class="centered">
      <section>
        <header>
          <h2>Games? Games!</h2>
        </header>
      </section>
      <MazeGame />
      <ChessGame />
    </div>
  </main>
</template>

<script>
import PageRibbon from '@/components/common/PageRibbon.vue';
import MazeGame from './MazeGame.vue';
import ChessGame from './ChessGame.vue';

export default {
  name: 'GamesPage',
  components: {PageRibbon, MazeGame, ChessGame}
};
</script>