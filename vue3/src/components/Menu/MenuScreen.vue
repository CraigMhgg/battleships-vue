<template>
  <MainMenu
    v-if="gameState === 'menu'"
    @start-game="handleGameStateChange('placement')"
    @show-instructions="handleGameStateChange('instructions')"
  />
  <InstructionsMenu
    v-else-if="gameState === 'instructions'"
    @back-to-menu="handleGameStateChange('menu')"
  />
</template>

<script setup>
import { useGameFlow } from '@/composables/useGameFlow';
import MainMenu from '@/components/Menu/MainMenu.vue';
import InstructionsMenu from '@/components/Menu/InstructionsMenu.vue';

const { gameState, handleGameStateChange } = useGameFlow();
</script>

<style scoped>
.menu-screen,
.instructions-screen {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 60vh;
}

.menu-content,
.instructions-content {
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

.instructions-text {
  text-align: left;
  background: #f5f5f5;
  padding: 1.5rem;
  border-radius: 8px;
  margin-bottom: 2rem;
  line-height: 1.6;
}

.instructions-text h3 {
  margin-top: 1.5rem;
  margin-bottom: 0.5rem;
  color: #333;
  font-size: 1.1rem;
}

.instructions-text h3:first-child {
  margin-top: 0;
}

.instructions-text p {
  margin: 0.5rem 0;
  color: #555;
}

.instructions-text ul {
  margin: 0.5rem 0 0.5rem 2rem;
  padding: 0;
}

.instructions-text li {
  margin: 0.25rem 0;
  color: #555;
}

.instructions-buttons {
  display: flex;
  justify-content: center;
}
</style>
