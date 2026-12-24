<template>
  <section class="maze" @keydown="moveWithKey">
    <h3>Maze</h3>
    <p id="maze-instructions">Use the arrow keys or select an adjacent tile to reach the flag.</p>
    <div class="grid" :style="{'--size': size}" role="group" aria-describedby="maze-instructions">
      <button
        v-for="(open, tile) in paths"
        :key="tile"
        type="button"
        :aria-label="tile === goal ? 'Goal tile' : `Maze tile ${tile + 1}`"
        :aria-current="tile === player ? 'location' : undefined"
        :tabindex="tile === player ? 0 : -1"
        :class="{north: open & 1, east: open & 2, south: open & 4, west: open & 8}"
        @click="moveTo(tile)"
      >
        {{ tile === player ? '●' : tile === goal ? '⚑' : '' }}
      </button>
    </div>
    <p v-if="player === goal" role="status">You reached the goal!</p>
    <button type="button" @click="restart">New maze</button>
  </section>
</template>

<script setup>
import {nextTick, ref} from 'vue';

const size = 9;
const goal = size * size - 1;
const directions = [
  {dx: 0, dy: -1, opening: 1, opposite: 4, key: 'ArrowUp'},
  {dx: 1, dy: 0, opening: 2, opposite: 8, key: 'ArrowRight'},
  {dx: 0, dy: 1, opening: 4, opposite: 1, key: 'ArrowDown'},
  {dx: -1, dy: 0, opening: 8, opposite: 2, key: 'ArrowLeft'}
];

function neighbor(tile, {dx, dy}) {
  const x = tile % size + dx;
  const y = Math.floor(tile / size) + dy;
  return x >= 0 && x < size && y >= 0 && y < size ? y * size + x : -1;
}

function generate() {
  const openings = Array(goal + 1).fill(0);
  const stack = [0];
  const visited = new Set(stack);
  while (stack.length) {
    const tile = stack[stack.length - 1];
    const available = directions.filter(direction => {
      const next = neighbor(tile, direction);
      return next !== -1 && !visited.has(next);
    });
    if (!available.length) {
      stack.pop();
      continue;
    }

    const direction = available[Math.floor(Math.random() * available.length)];
    const next = neighbor(tile, direction);
    openings[tile] |= direction.opening;
    openings[next] |= direction.opposite;
    visited.add(next);
    stack.push(next);
  }

  return openings;
}

const paths = ref(generate());
const player = ref(0);

function moveTo(tile) {
  if (player.value === goal) return;
  if (directions.some(direction => (paths.value[player.value] & direction.opening) && neighbor(player.value, direction) === tile)) {
    player.value = tile;
  }
}

async function moveWithKey(event) {
  if (!event.target.closest('.grid')) return;
  const direction = directions.find(({key}) => key === event.key);
  if (direction) {
    event.preventDefault();
    moveTo(neighbor(player.value, direction));
    const grid = event.target.closest('.grid');
    await nextTick();
    grid.querySelector('[aria-current="location"]').focus();
  }
}

function restart() {
  paths.value = generate();
  player.value = 0;
}
</script>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(var(--size), 1fr);
  width: min(100%, 20rem);
  padding: 0;
  margin: 0 auto;
}

.grid button {
  aspect-ratio: 1;
  padding: 0;
  margin: 0;
  border-radius: 0;
  border: 1px solid #243146;
  background: #edf6fc;
  color: #173c75;
}

.grid button:focus-visible { outline-offset: -4px; }
.grid .north { border-top-color: transparent; }
.grid .east { border-right-color: transparent; }
.grid .south { border-bottom-color: transparent; }
.grid .west { border-left-color: transparent; }
</style>
