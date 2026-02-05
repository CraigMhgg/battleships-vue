<template>
  <div class="game-container">
    <Toast ref="toastRef" />
    <MenuScreen v-if="['menu', 'instructions'].includes(gameState)" />
    <GameScreen v-else-if="['placement', 'playing'].includes(gameState)" />
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useBattleshipsState } from '@/composables/useBattleshipsState';
import { useGameFlow } from '@/composables/useGameFlow';
import { useToastMessages } from '@/composables/useToastMessages';
import MenuScreen from '@/components/Menu/MenuScreen.vue';
import GameScreen from '@/components/Gameplay/GameScreen.vue';
import Toast from '@/components/Toast.vue';

const toastRef = ref(null);
const { gameState } = useGameFlow();
const state = useBattleshipsState();

useToastMessages(state.message, toastRef);
</script>

<style scoped>
.game-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  max-width: 1400px;
  margin: 0 auto;
  padding: 2rem;
}
</style>
