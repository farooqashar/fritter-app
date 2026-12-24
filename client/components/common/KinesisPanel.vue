<template>
  <div :style="{ '--x': x + 'px', '--y': y + 'px' }" @pointermove="move" @pointerleave="reset">
    <slot />
  </div>
</template>

<script setup>
import {ref} from 'vue';

const x = ref(0);
const y = ref(0);

function move(event) {
  const bounds = event.currentTarget.getBoundingClientRect();
  x.value = (event.clientX - bounds.left - bounds.width / 2) / bounds.width * 20;
  y.value = (event.clientY - bounds.top - bounds.height / 2) / bounds.height * 20;
}

function reset() {
  x.value = 0;
  y.value = 0;
}
</script>

<style scoped>
@media (prefers-reduced-motion: no-preference) {
  :deep([data-kinesis]) {
    transform: translate(var(--x), var(--y));
    transition: transform 120ms ease-out;
  }
}
</style>
