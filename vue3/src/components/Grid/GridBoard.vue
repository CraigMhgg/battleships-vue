<template>
  <div
    class="grid-wrapper"
    :style="{ gridTemplateColumns: 'auto 1fr', gridTemplateRows: 'auto 1fr' }"
  >
    <!-- top-left corner -->
    <div class="corner grid-label"></div>

    <!-- column labels (top-right) -->
    <div
      class="column-labels"
      :style="{ display: 'grid', gridTemplateColumns: `repeat(${columns}, ${cellSize}px)` }"
    >
      <div
        v-for="c in columns"
        :key="'column-' + c"
        class="grid-label"
      >
        {{ String.fromCharCode(64 + c) }}
      </div>
    </div>

    <!-- row labels (bottom-left) -->
    <div class="row-labels">
      <div
        v-for="r in rows"
        :key="'row-' + r"
        class="grid-label"
        :style="{ height: cellSize + 'px' }"
      >
        {{ r }}
      </div>
    </div>

    <!-- bordered cells grid (bottom-right) -->
    <div
      class="cells"
      :style="{
        display: 'grid',
        gridTemplateColumns: `repeat(${columns}, ${cellSize}px)`,
        gridAutoRows: cellSize + 'px',
      }"
    >
      <template
        v-for="r in rows"
        :key="'row-cells-' + r"
      >
        <Tile
          v-for="c in columns"
          :key="`cell-${r}-${c}`"
          :size="cellSize"
          :color="getCellColor(r - 1, c - 1)"
          :row="r"
          :column="c"
          @cell-click="handleCellClicked"
          @drop="handleDrop"
          @drag-over="handleDragOver"
          @drag-leave="handleDragLeave"
        />
      </template>

      <!-- preview overlays -->
      <div
        v-for="p in previewPositions"
        :key="`preview-${p.row}-${p.col}`"
        class="preview"
        :class="{ invalid: !previewValid }"
        :style="{ gridColumn: p.col, gridRow: p.row }"
      />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import Tile from '@/components/Grid/components/GridTile.vue';

const props = defineProps({
  grid: {
    type: Array,
    required: true,
  },
  showShips: {
    type: Boolean,
    default: false,
  },
  placementOrientation: {
    type: Boolean,
    default: true,
  },
});

const emit = defineEmits(['cell-click', 'drop']);

const rows = ref(10);
const columns = ref(10);
const cellSize = ref(60);
const previewPositions = ref([]);
const previewValid = ref(true);

function getCellColor(rowIndex, colIndex) {
  const cellState = props.grid[rowIndex]?.[colIndex];

  if (cellState === 'sunk') return '#8B0000'; // dark red for sunk ships

  // For player's grid (showShips=true), show hits in red to indicate computer hit
  // For computer's grid (showShips=false), show hits in orange to indicate partial hit
  if (cellState === 'hit') {
    return props.showShips ? '#ff0000' : '#ffaa00';
  }

  if (cellState === 'miss') return '#4444ff'; // blue for miss
  if (cellState === 'ship' && props.showShips) return '#ffaa00'; // orange for ship (only if showing)

  // Alternating water colors (also used for hidden ships)
  return (rowIndex + colIndex) % 2 === 0 ? '#eee' : '#ccc';
}

function handleCellClicked(row, column) {
  emit('cell-click', row, column);
}

function handleDrop(toRow, toCol, data) {
  // clear preview on drop
  previewPositions.value = [];
  emit('drop', toRow, toCol, data);
}

function handleDragOver(toRow, toCol, data) {
  // only preview palette placements
  if (!data || data.type !== 'palette') return;

  const length = data.length;
  const horizontal = props.placementOrientation;
  const startR = toRow - 1;
  const startC = toCol - 1;

  const positions = [];
  let valid = true;
  for (let i = 0; i < length; i++) {
    const r = horizontal ? startR : startR + i;
    const c = horizontal ? startC + i : startC;
    // out of bounds
    if (r < 0 || r >= rows.value || c < 0 || c >= columns.value) {
      valid = false;
      break;
    }
    // collision with existing ship
    if (props.grid[r]?.[c] === 'ship') {
      valid = false;
    }
    positions.push({ row: r + 1, col: c + 1 });
  }

  previewPositions.value = positions;
  previewValid.value = valid;
}

function handleDragLeave() {
  previewPositions.value = [];
  previewValid.value = true;
}
</script>

<style scoped>
.grid-wrapper {
  display: grid;
  gap: 8px;
  align-items: start;
  width: fit-content;
  margin: 0 auto;
}

.grid-label {
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
}

.column-labels {
  overflow: hidden;
}

.row-labels {
  display: grid;
  grid-auto-rows: min-content;
}

.cells {
  border: 2px solid #000;
  box-sizing: border-box;
  display: grid;
  gap: 2px;
}

.square {
  display: block;
}

.preview {
  background: rgba(40, 167, 69, 0.45);
  border: 1px dashed rgba(0, 0, 0, 0.2);
}
.preview.invalid {
  background: rgba(220, 53, 69, 0.45);
}
</style>
