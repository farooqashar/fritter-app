<template>
  <span class="avatar" aria-hidden="true">{{ initials }}</span>
</template>

<script setup>
import {computed} from 'vue';

const props = defineProps({username: {type: String, default: ''}});
const initials = computed(() => Array.from(props.username.trim()).slice(0, 2).join('').toUpperCase());
</script>

<style scoped>
.avatar {
  display: inline-grid;
  place-items: center;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 50%;
  background: #3457d5;
  color: white;
  font-weight: bold;
}
</style>
