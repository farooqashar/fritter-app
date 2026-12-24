<template>
  <button
    type="button"
    class="flip-card"
    :aria-expanded="revealed"
    @click="revealed = !revealed"
  >
    <strong>{{ title }}</strong>
    <span v-if="revealed"><slot name="back" /></span>
    <span v-else><slot /></span>
    <small>{{ revealed ? 'Click to go back' : 'Click to reveal' }}</small>
  </button>
</template>

<script setup>
import {ref} from 'vue';

defineProps({title: {type: String, required: true}});
const revealed = ref(false);
</script>

<style scoped>
.flip-card {
  display: inline-flex;
  flex-direction: column;
  gap: 0.5rem;
  min-width: 10rem;
  min-height: 5.5rem;
  justify-content: center;
}

.flip-card[aria-expanded='true'] {
  background: #d9ebf8;
  color: #163555;
}
</style>
