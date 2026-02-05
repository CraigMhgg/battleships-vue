<template>
  <div class="placement-phase">
    <div class="placement-controls">
      <button
        @click="toggleOrientation"
        class="control-button"
      >
        Orientation: {{ isHorizontal ? 'Horizontal' : 'Vertical' }}
      </button>
      <PrimaryButton
        label="Reset Ships"
        variant="primary"
        size="sm"
        @click="resetPlacement"
      />
      <PrimaryButton
        label="Confirm & Start"
        variant="primary"
        size="sm"
        :disabled="!allShipsPlaced"
        @click="handleConfirmPlacement"
      />
      <PrimaryButton
        label="Back to Menu"
        variant="secondary"
        size="sm"
        @click="handleBackToMenu"
      />
    </div>

    <div class="grids-container placement-layout">
      <div class="grid-section">
        <h2>Place Your Ships</h2>
        <p class="placement-hint">
          Drag ships from the palette into the grid. Click on a ship to remove it.
        </p>
        <GameBoard
          :grid="playerGrid"
          :show-ships="true"
          :placementOrientation="isHorizontal"
          @cell-click="handleCellClick"
          @drop="handleBoardDrop"
        />
      </div>

      <div class="palette-section">
        <h3>Ship Palette</h3>
        <div class="palette">
          <div
            v-for="ship in shipsToPlace"
            :key="ship.name"
            class="palette-ship"
            :class="{ horizontal: isHorizontal, vertical: !isHorizontal }"
            :draggable="!ship.placed"
            @dragstart="handlePaletteDragStart($event, ship)"
          >
            <div
              class="ship-block"
              v-for="n in ship.length"
              :key="n"
            ></div>
            <div class="ship-label">{{ ship.name }} <span v-if="ship.placed">✓</span></div>
          </div>
        </div>
        <div class="ship-status">
          <div
            v-for="ship in shipsToPlace"
            :key="ship.name"
            class="ship-item"
          >
            <span :class="{ placed: ship.placed }">
              {{ ship.name }}: {{ ship.placed ? '✓' : '○' }}
            </span>
          </div>
        </div>
      </div>

      <!-- ghost ship for cursor tracking -->
      <div
        v-if="ghostShip"
        class="ghost-ship-container"
        :style="{ left: ghostShip.x + 'px', top: ghostShip.y + 'px' }"
      >
        <div
          class="ghost-ship"
          :class="{
            valid: ghostShip.valid,
            invalid: !ghostShip.valid,
            horizontal: isHorizontal,
            vertical: !isHorizontal,
          }"
        >
          <div
            class="ghost-block"
            v-for="n in ghostShip.length || 0"
            :key="n"
          ></div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useBattleshipsState } from '@/composables/useBattleshipsState';
import { usePlacement } from '@/composables/usePlacement';
import { useGameFlow } from '@/composables/useGameFlow';
import { useGhostShipDrag } from '@/composables/useGhostShipDrag';
import GameBoard from '@/components/Grid/GridBoard.vue';
import PrimaryButton from '@/components/PrimaryButton.vue';

const state = useBattleshipsState();
const { playerGrid, shipsToPlace, isHorizontal, gameStarted, resetGameState } = state;

const { gameState } = useGameFlow();

const {
  allShipsPlaced,
  placeShipFromPalette,
  removeShip,
  moveShip,
  areAllShipsPlaced,
  resetPlacement,
} = usePlacement(state);

function toggleOrientation() {
  isHorizontal.value = !isHorizontal.value;
}

const { ghostShip, dragging, onPaletteDragStart } = useGhostShipDrag(toggleOrientation);

function handleCellClick(row, column) {
  if (gameStarted.value) {
    return;
  }
  removeShip(row - 1, column - 1);
}

function handleBoardDrop(toRow, toColumn, data) {
  if (!data) {
    return;
  }

  if (data.type === 'palette') {
    placeShipFromPalette(toRow - 1, toColumn - 1, data.length, isHorizontal.value);
    dragging.value = false;
    return;
  }

  moveShip(toRow - 1, toColumn - 1, data.row - 1, data.column - 1);
  dragging.value = false;
}

function handlePaletteDragStart(e, ship) {
  onPaletteDragStart(e, ship);
}

function handleConfirmPlacement() {
  if (areAllShipsPlaced()) {
    gameState.value = 'playing';
  }
}

function handleBackToMenu() {
  resetGameState();
  gameState.value = 'menu';
}
</script>

<style scoped>
.placement-phase {
  width: 100%;
}

.placement-controls {
  display: flex;
  gap: 1rem;
  justify-content: center;
  margin-bottom: 2rem;
}

.control-button {
  padding: 0.7rem 1.5rem;
  font-size: 1rem;
  font-weight: bold;
  background-color: #28a745;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.3s;
}

.control-button:hover {
  background-color: #218838;
}

.placement-hint {
  font-size: 0.9rem;
  color: #666;
  margin: 0 0 1rem 0;
  font-style: italic;
}

.ship-status {
  margin-top: 1rem;
  padding: 1rem;
  background-color: #f0f0f0;
  border-radius: 4px;
  display: flex;
  gap: 1.5rem;
  justify-content: center;
  flex-wrap: wrap;
}

.ship-item {
  font-weight: bold;
  font-size: 0.95rem;
}

.ship-item span {
  color: #666;
}

.ship-item .placed {
  color: #28a745;
}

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

.palette-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
}

.palette {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.palette-ship {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem;
  border: 1px dashed #ccc;
  border-radius: 4px;
  background: #fafafa;
  cursor: grab;
  transition: transform 0.2s;
}

.palette-ship.horizontal {
  flex-direction: row;
}

.palette-ship.vertical {
  flex-direction: column;
}

.palette-ship[draggable='false'] {
  opacity: 0.5;
  cursor: not-allowed;
}

.ship-block {
  width: 18px;
  height: 18px;
  background: #ffaa00;
  border: 1px solid #333;
}

.ship-label {
  font-size: 0.9rem;
}

.ghost-ship-container {
  position: fixed;
  pointer-events: none;
  z-index: 10000;
}

.ghost-ship {
  display: flex;
  gap: 2px;
  padding: 3px;
  background: rgba(255, 170, 0, 0.3);
  border: 2px dashed #ffaa00;
  border-radius: 2px;
}

.ghost-ship.horizontal {
  flex-direction: row;
}

.ghost-ship.vertical {
  flex-direction: column;
}

.ghost-ship.valid {
  border-color: #28a745;
  background: rgba(40, 167, 69, 0.2);
}

.ghost-ship.invalid {
  border-color: #dc3545;
  background: rgba(220, 53, 69, 0.2);
}

.ghost-block {
  width: 30px;
  height: 30px;
  background: #ffaa00;
  opacity: 0.6;
  border: 1px solid #333;
  border-radius: 2px;
}

@media (max-width: 900px) {
  .grids-container {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
}
</style>
