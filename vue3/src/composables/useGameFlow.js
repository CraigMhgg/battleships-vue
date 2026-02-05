import { ref } from 'vue';

const gameState = ref('menu');

function handleGameStateChange(newState) {
  gameState.value = newState;
}

export function useGameFlow() {
  return {
    gameState,
    handleGameStateChange,
  };
}
