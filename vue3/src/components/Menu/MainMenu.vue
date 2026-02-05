<template>
  <div class="menu-screen">
    <div class="menu-content">
      <div class="menu-title">Welcome to Battleship</div>
      <p class="menu-description">Strategic naval combat on the high seas!</p>
      <div class="menu-buttons">
        <PrimaryButton
          label="Play Game"
          variant="primary"
          size="lg"
          @click="emit('start-game')"
        />
        <PrimaryButton
          label="Instructions"
          variant="secondary"
          size="lg"
          @click="emit('show-instructions')"
        />
      </div>
    </div>
  </div>
</template>
<script setup>
import { defineEmits } from 'vue';
import PrimaryButton from '@/components/PrimaryButton.vue';

const emit = defineEmits(['start-game', 'show-instructions']);
</script>
<style scoped>
.menu-screen {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 60vh;
}

.menu-content {
  text-align: center;
  max-width: 600px;
  padding: 2rem;
}

.menu-title {
  font-size: 2.5rem;
  font-weight: bold;
  margin-bottom: 1rem;
  color: #333;
}

.menu-description {
  font-size: 1.2rem;
  color: #666;
  margin-bottom: 2rem;
}

.menu-buttons {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  align-items: center;
}
</style>
