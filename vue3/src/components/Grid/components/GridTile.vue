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

const emit = defineEmits(['cell-click', 'drag-start', 'drop', 'drag-over', 'drag-leave']);
const props = defineProps({
  size: {
    type: Number,
    default: 60,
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

function onDragStart(e) {
  if (!isShip.value) return;
  e.dataTransfer.effectAllowed = 'move';
  e.dataTransfer.setData('text/plain', JSON.stringify({ row: props.row, col: props.column }));
  emit('drag-start', props.row, props.column);
}

function onDragOver(e) {
  e.preventDefault();
  e.dataTransfer.dropEffect = 'move';
  try {
    const raw = e.dataTransfer.getData('text/plain');
    if (raw) {
      const parsed = JSON.parse(raw);
      emit('drag-over', props.row, props.column, parsed);
    }
  } catch (err) {
    // ignore
  }
}

function onDragLeave(e) {
  if (e.target === e.currentTarget) {
    emit('drag-leave', props.row, props.column);
  }
}

function onDrop(e) {
  e.preventDefault();
  const data = JSON.parse(e.dataTransfer.getData('text/plain'));
  emit('drop', props.row, props.column, data);
}

function onDragEnd(e) {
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
