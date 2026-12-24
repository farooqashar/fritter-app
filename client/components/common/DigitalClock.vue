<template>
  <time :datetime="now.toISOString()">{{ clock.format(now) }}</time>
</template>

<script setup>
import {onMounted, onUnmounted, ref} from 'vue';

const now = ref(new Date());
const clock = new Intl.DateTimeFormat(undefined, {
  hour: 'numeric',
  minute: '2-digit',
  second: '2-digit',
  hour12: true
});
let timer;
onMounted(() => {
  timer = setInterval(() => { now.value = new Date(); }, 1000);
});
onUnmounted(() => clearInterval(timer));
</script>
