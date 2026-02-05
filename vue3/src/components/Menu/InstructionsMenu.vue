<template>
  <div class="instructions-screen">
    <div class="instructions-content">
      <h2>How to Play Battleship</h2>
      <div class="instructions-text">
        <h3>Setup Phase</h3>
        <p>Drag ships from the palette onto your grid to position them. You have:</p>
        <ul>
          <li><strong>1 Battleship</strong> (5 squares)</li>
          <li><strong>2 Destroyers</strong> (4 squares each)</li>
        </ul>

        <h3>Battle Phase</h3>
        <p>
          Enter coordinates (A-J for columns, 1-10 for rows) or click on the computer's grid to
          target.
        </p>
        <ul>
          <li><span class="color-hit">Orange</span> = Hit but not destroyed</li>
          <li><span class="color-sunk">Dark Red</span> = Ship destroyed</li>
          <li><span class="color-miss">Blue</span> = Miss</li>
        </ul>
        <p>Sink all the computer's ships before it sinks yours!</p>
      </div>
      <div class="instructions-buttons">
        <PrimaryButton
          label="Back to Menu"
          variant="secondary"
          size="lg"
          @click="emit('back-to-menu')"
        />
      </div>
    </div>
  </div>
</template>
<script setup>
import { defineEmits } from 'vue';
import PrimaryButton from '@/components/PrimaryButton.vue';

const emit = defineEmits(['back-to-menu']);
</script>
<style scoped>
.instructions-screen {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 60vh;
}

.instructions-content {
  text-align: center;
  max-width: 600px;
  padding: 2rem;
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
