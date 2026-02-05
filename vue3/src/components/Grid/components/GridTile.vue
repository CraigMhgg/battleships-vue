<template>
  <div
    class="square"
    :style="{ width: props.size + 'px', height: props.size + 'px', backgroundColor: props.color }"
    :draggable="isShip"
    @click="emit('cell-click', props.row, props.column)"
    @dragstart="onDragStart"
    @dragover="onDragOver"
    @drop="onDrop"
    @dragleave="onDragLeave"
    @dragend="onDragEnd"
  />
</template>

<script setup>
import { computed } from 'vue';
import { GRID_CELL_SIZE } from '@/config/gameConfig';

const emit = defineEmits(['cell-click', 'drag-start', 'drop', 'drag-over', 'drag-leave']);
const props = defineProps({
  size: {
    type: Number,
    default: GRID_CELL_SIZE,
  },
  color: {
    type: String,
    default: '#eee',
  },
  row: {
    type: Number,
    required: false,
  },
  column: {
    type: Number,
    required: false,
  },
});

const isShip = computed(() => props.color === '#ffaa00');

function onDragStart(event) {
  if (!isShip.value) {
    return;
  }
  event.dataTransfer.effectAllowed = 'move';
  event.dataTransfer.setData('text/plain', JSON.stringify({ row: props.row, col: props.column }));
  emit('drag-start', props.row, props.column);
}

function onDragOver(event) {
  event.preventDefault();
  event.dataTransfer.dropEffect = 'move';
  try {
    const raw = event.dataTransfer.getData('text/plain');
    if (raw) {
      const parsed = JSON.parse(raw);
      emit('drag-over', props.row, props.column, parsed);
    }
  } catch (error) {
    // Invalid drag data format - ignore and continue
  }
}

function onDragLeave(event) {
  if (event.target === event.currentTarget) {
    emit('drag-leave', props.row, props.column);
  }
}

function onDrop(event) {
  event.preventDefault();
  const data = JSON.parse(event.dataTransfer.getData('text/plain'));
  emit('drop', props.row, props.column, data);
}

function onDragEnd(event) {
  // Cleanup if needed
}
</script>

<style scoped>
.square {
  display: inline-block;
  cursor: grab;
  transition: transform 0.1s;
}

.square[draggable='true']:hover {
  transform: scale(1.05);
  cursor: grab;
}

.square[draggable='true']:active {
  cursor: grabbing;
}
</style>
