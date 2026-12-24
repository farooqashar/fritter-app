<template>
  <div :class="['particles', {snow}]" aria-hidden="true">
    <span v-for="dot in 16" :key="dot" :style="{'--dot': dot}" />
  </div>
</template>

<script setup>
defineProps({snow: Boolean});
</script>

<style scoped>
.particles {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
  z-index: -1;
}

.particles.snow {
  position: fixed;
  z-index: 1;
}

span {
  position: absolute;
  left: calc(var(--dot) * 6%);
  bottom: 0;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: white;
  animation: rise 2s calc(var(--dot) * -0.17s) infinite ease-out;
}

.snow span {
  top: 0;
  bottom: auto;
  background: #acdfff;
  animation: fall calc(7s + var(--dot) * 0.31s) calc(var(--dot) * -1s) infinite linear;
}

@keyframes rise {
  from { transform: translateY(0); opacity: 0.55; }
  to { transform: translateY(-6rem); opacity: 0; }
}

@keyframes fall {
  from { transform: translateY(-1rem); }
  to { transform: translate(2rem, 100vh); }
}

@media (prefers-reduced-motion: reduce) {
  .particles { display: none; }
}
</style>
