<template>
  <div class="controls">
    <input
      v-model="targetInput"
      type="text"
      placeholder="Enter target (e.g., A5)"
      class="target-input"
      :disabled="props.disabled"
      @keyup.enter="fireAtTarget"
    />
    <button
      @click="fireAtTarget"
      :disabled="props.disabled"
      class="fire-button"
    >
      Fire
    </button>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { ASCII_CODE_A } from '@/config/gameConfig';

const props = defineProps({
  disabled: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(['fire']);
const targetInput = ref('');

function fireAtTarget() {
  if (props.disabled) {
    return;
  }

  const input = targetInput.value.trim().toUpperCase();
  const match = input.match(/^([A-J])(\d{1,2})$/);

  if (!match) {
    alert('Invalid format. Use A5, B10, etc.');
    return;
  }

  const column = match[1].charCodeAt(0) - ASCII_CODE_A;
  const row = parseInt(match[2], 10) - 1;

  if (column < 0 || column >= 10 || row < 0 || row >= 10) {
    alert('Target out of range. Use A1-J10.');
    return;
  }

  emit('fire', row, column);
  targetInput.value = '';
}

function setInput(val) {
  targetInput.value = val;
}

defineExpose({ setInput });
</script>

<style scoped>
.controls {
  display: flex;
  gap: 0.5rem;
  margin: 1rem 0;
  justify-content: center;
  align-items: center;
}

.target-input {
  padding: 0.5rem;
  font-size: 1rem;
  border: 2px solid #333;
  border-radius: 4px;
  text-transform: uppercase;
}

.target-input:disabled {
  background-color: #f0f0f0;
  cursor: not-allowed;
  opacity: 0.6;
}

.fire-button {
  padding: 0.5rem 1rem;
  font-size: 1rem;
  font-weight: bold;
  background-color: #007bff;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.3s;
}

.fire-button:hover {
  background-color: #0056b3;
}

.fire-button:active {
  background-color: #004085;
}

.fire-button:disabled {
  background-color: #6c757d;
  cursor: not-allowed;
  opacity: 0.6;
}
</style>
