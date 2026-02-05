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
        v-for="columnIndex in columns"
        :key="'column-' + columnIndex"
        class="grid-label"
      >
        {{ String.fromCharCode(ASCII_CODE_BEFORE_A + columnIndex) }}
      </div>
    </div>

    <!-- row labels (bottom-left) -->
    <div class="row-labels">
      <div
        v-for="rowIndex in rows"
        :key="'row-' + rowIndex"
        class="grid-label"
        :style="{ height: cellSize + 'px' }"
      >
        {{ rowIndex }}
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
        v-for="rowIndex in rows"
        :key="'row-cells-' + rowIndex"
      >
        <Tile
          v-for="columnIndex in columns"
          :key="`cell-${rowIndex}-${columnIndex}`"
          :size="cellSize"
          :color="getCellColor(rowIndex - 1, columnIndex - 1)"
          :row="rowIndex"
          :column="columnIndex"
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
import { GRID_CELL_SIZE, ASCII_CODE_BEFORE_A } from '@/config/gameConfig';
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
const cellSize = ref(GRID_CELL_SIZE);
const previewPositions = ref([]);
const previewValid = ref(true);

function getCellColor(rowIndex, colIndex) {
  const cellState = props.grid[rowIndex]?.[colIndex];

  if (cellState === 'sunk') {
    return '#8B0000'; // dark red for sunk ships
  }

  // For player's grid (showShips=true), show hits in red to indicate computer hit
  // For computer's grid (showShips=false), show hits in orange to indicate partial hit
  if (cellState === 'hit') {
    return props.showShips ? '#ff0000' : '#ffaa00';
  }

  if (cellState === 'miss') {
    return '#4444ff'; // blue for miss
  }
  if (cellState === 'ship' && props.showShips) {
    return '#ffaa00'; // orange for ship (only if showing)
  }

  // Alternating water colors (also used for hidden ships)
  return (rowIndex + colIndex) % 2 === 0 ? '#eee' : '#ccc';
}

function handleCellClicked(row, column) {
  emit('cell-click', row, column);
}

function handleDrop(toRow, toColumn, data) {
  // clear preview on drop
  previewPositions.value = [];
  emit('drop', toRow, toColumn, data);
}

function handleDragOver(toRow, toColumnumn, data) {
  // only preview palette placements
  if (!data || data.type !== 'palette') {
    return;
  }

  const length = data.length;
  const horizontal = props.placementOrientation;
  const startRow = toRow - 1;
  const startColumn = toColumn - 1;

  const positions = [];
  let valid = true;
  for (let i = 0; i < length; i++) {
    const rowIndex = horizontal ? startRow : startRow + i;
    const columnIndex = horizontal ? startColumn + i : startColumn;
    // out of bounds
    if (rowIndex < 0 || rowIndex >= rows.value || columnIndex < 0 || columnIndex >= columns.value) {
      valid = false;
      break;
    }
    // collision with existing ship
    if (props.grid[rowIndex]?.[columnIndex] === 'ship') {
      valid = false;
    }
    positions.push({ row: rowIndex + 1, col: columnIndex + 1 });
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
