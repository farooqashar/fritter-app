<template>
  <select v-model="selection" :aria-label="placeholder">
    <option value="" disabled>{{ placeholder }}</option>
    <option v-for="(option, index) in options" :key="index" :value="index">
      {{ option.name }}
    </option>
  </select>
</template>

<script setup>
import {computed} from 'vue';

const props = defineProps({
  options: {type: Array, required: true},
  selected: {type: Object, required: true},
  placeholder: {type: String, required: true}
});
const emit = defineEmits(['updateOption']);

const selection = computed({
  get() {
    const index = props.options.findIndex(option => option.name === props.selected.name);
    return index === -1 ? '' : index;
  },
  set(index) {
    if (props.options[index]) emit('updateOption', props.options[index]);
  }
});
</script>
