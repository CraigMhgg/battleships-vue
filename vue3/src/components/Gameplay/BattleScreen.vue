<template>
  <div>
    <GameControls
      ref="controlsRef"
      :disabled="isComputerTurn"
      @fire="handleFire"
    />

    <div class="grids-container">
      <div class="grid-section">
        <h2>Your Ships (Computer's Target)</h2>
        <GameBoard
          :grid="playerGrid"
          :show-ships="true"
        />
      </div>

      <div class="grid-section">
        <h2>Computer's Ships</h2>
        <GameBoard
          :grid="computerGrid"
          :show-ships="false"
          @cell-click="handleComputerCellClick"
        />
      </div>
    </div>

    <GameOverModal
      v-if="isGameOver"
      @play-again="handlePlayAgain"
      @back-to-menu="handleBackToMenu"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useBattleshipsState } from '@/composables/useBattleshipsState';
import { useGameFlow } from '@/composables/useGameFlow';
import { useBattleshipsLogic } from '@/composables/useBattleshipsLogic';
import { useBattleshipsAI } from '@/composables/useBattleshipsAI';
import { COMPUTER_TURN_DELAY_MS, ASCII_CODE_A } from '@/config/gameConfig';
import GameBoard from '@/components/Grid/GridBoard.vue';
import GameControls from '@/components/GameControls.vue';
import GameOverModal from '@/components/Gameplay/GameOverModal.vue';

const { handleGameStateChange } = useGameFlow();

const controlsRef = ref(null);
const isComputerTurn = ref(false);

const state = useBattleshipsState();
const { playerGrid, computerGrid, isGameOver, resetGameState } = state;
const logic = useBattleshipsLogic(state);
const ai = useBattleshipsAI(state.playerGrid);

function handleFire(row, column) {
  if (isGameOver.value || isComputerTurn.value) {
    return;
  }

  const playerResult = logic.firePlayerShot(row, column);
  if (playerResult?.alreadyShot) {
    return;
  }

  if (!isGameOver.value) {
    isComputerTurn.value = true;
    setTimeout(() => {
      const { row, column } = ai.getTarget();
      const result = logic.fireComputerShot(row, column);

      if (result?.hit) {
        ai.onHit(row, column);
      } else {
        ai.resetHunt();
      }
      isComputerTurn.value = false;
    }, COMPUTER_TURN_DELAY_MS);
  }
}

function handleComputerCellClick(row, column) {
  if (isComputerTurn.value || isGameOver.value) {
    return;
  }

  const zeroRow = row - 1;
  const zeroColumn = column - 1;

  const columnLetter = String.fromCharCode(ASCII_CODE_A + zeroColumn);
  const rowNumber = zeroRow + 1;
  const target = `${columnLetter}${rowNumber}`;

  if (controlsRef.value) {
    controlsRef.value.setInput(target);
  }
}

function handleResetGame() {
  resetGameState();
  ai.reset();
}

function handlePlayAgain() {
  handleResetGame();
  handleGameStateChange('placement');
}

function handleBackToMenu() {
  handleResetGame();
  handleGameStateChange('menu');
}
</script>

<style scoped>
.grids-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  margin: 2rem 0;
}

.grid-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
}

.grid-section h2 {
  margin: 0;
  font-size: 1rem;
}

@media (max-width: 900px) {
  .grids-container {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
}
</style>
