<template>
  <p class="ribbon">{{ text }}</p>
</template>

<script setup>
defineProps({text: {type: String, required: true}});
</script>

<style scoped>
.ribbon {
  display: inline-block;
  margin: 0;
  padding: 0.3rem 0.85rem;
  background: #3457d5;
  color: white;
  font-weight: bold;
  clip-path: polygon(0 0, 100% 0, 94% 50%, 100% 100%, 0 100%);
}
</style>
