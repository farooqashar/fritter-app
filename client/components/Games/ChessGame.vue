<template>
  <section class="chess">
    <h3>Chess</h3>
    <p role="status">{{ status }}</p>
    <div class="board" role="group" aria-label="Chessboard">
      <button
        v-for="cell in cells"
        :key="cell.square"
        type="button"
        :class="{dark: cell.dark, legal: destinations.includes(cell.square)}"
        :aria-pressed="selected === cell.square"
        :aria-label="`${cell.square}${cell.piece ? ': ' + pieceNames[cell.piece.type] + ' (' + (cell.piece.color === 'w' ? 'white' : 'black') + ')' : ''}`"
        @click="select(cell)"
      >
        {{ cell.piece ? symbols[cell.piece.color][cell.piece.type] : '' }}
      </button>
    </div>
    <button type="button" @click="restart">New game</button>
  </section>
</template>

<script setup>
import {computed, ref, shallowRef, triggerRef} from 'vue';
import {Chess} from 'chess.js';

const files = 'abcdefgh';
const pieceNames = {p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king'};
const symbols = {
  w: {p: '♙', n: '♘', b: '♗', r: '♖', q: '♕', k: '♔'},
  b: {p: '♟', n: '♞', b: '♝', r: '♜', q: '♛', k: '♚'}
};
const game = shallowRef(new Chess());
const selected = ref(null);
const destinations = computed(() => selected.value
  ? game.value.moves({square: selected.value, verbose: true}).map(move => move.to)
  : []);
const status = computed(() => {
  const position = game.value;
  const turn = position.turn() === 'w' ? 'White' : 'Black';
  if (position.isCheckmate()) return `Checkmate. ${turn === 'White' ? 'Black' : 'White'} wins.`;
  if (position.isStalemate() || position.isInsufficientMaterial()) return 'Draw.';
  return `${turn} to move${position.isCheck() ? ' (check)' : ''}.`;
});

const cells = computed(() => game.value.board().flatMap((rank, y) => rank.map((piece, x) => ({
  piece,
  square: files[x] + (8 - y),
  dark: (x + y) % 2 === 1
}))));

function select({square, piece}) {
  const position = game.value;
  if (position.isCheckmate() || position.isStalemate() || position.isInsufficientMaterial()) return;
  if (destinations.value.includes(square)) {
    position.move({from: selected.value, to: square, promotion: 'q'});
    triggerRef(game);
    selected.value = null;
  } else if (piece?.color === position.turn() && selected.value !== square) {
    selected.value = square;
  } else {
    selected.value = null;
  }
}

function restart() {
  game.value = new Chess();
  selected.value = null;
}
</script>

<style scoped>
.board {
  display: grid;
  grid-template-columns: repeat(8, 1fr);
  width: min(100%, 22rem);
  padding: 0;
  margin: 0 auto;
}

.board button {
  aspect-ratio: 1;
  padding: 0;
  margin: 0;
  border-radius: 0;
  font-size: clamp(1.1rem, 6vw, 1.75rem);
  background: #f4ead7;
  color: #151515;
}

.board button:focus-visible { outline-offset: -4px; }
.board .dark { background: #bd8b63; }
.board [aria-pressed='true'] { background: #f8d775; }
.board .legal { box-shadow: inset 0 0 0 3px #417349; }
</style>
