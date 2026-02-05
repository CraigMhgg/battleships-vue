<template>
  <div
    class="modal-overlay"
    @click.self="emit('back-to-menu')"
  >
    <div class="modal-content">
      <h2 class="modal-title">{{ playerWon ? '🎉 Victory!' : '💔 Defeat' }}</h2>
      <div class="score-box">
        <div class="score-item">
          <div class="score-label">Your Wins</div>
          <div class="score-value">{{ playerWins }}</div>
        </div>
        <div class="score-item">
          <div class="score-label">Computer Wins</div>
          <div class="score-value">{{ computerWins }}</div>
        </div>
      </div>
      <p class="modal-message">
        {{
          playerWon
            ? 'Congratulations! You sank all enemy ships!'
            : 'The computer sank all your ships. Better luck next time!'
        }}
      </p>
      <div class="modal-buttons">
        <PrimaryButton
          label="Play Again"
          variant="primary"
          size="lg"
          @click="emit('play-again')"
        />
        <PrimaryButton
          label="Quit to Menu"
          variant="secondary"
          size="lg"
          @click="emit('back-to-menu')"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { useBattleshipsState } from '@/composables/useBattleshipsState';
import PrimaryButton from '@/components/PrimaryButton.vue';

const { playerWon, playerWins, computerWins } = useBattleshipsState();

const emit = defineEmits(['play-again', 'back-to-menu']);
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 10002;
}

.modal-content {
  background: white;
  border-radius: 12px;
  padding: 2rem;
  max-width: 500px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  animation: modalSlideIn 0.3s ease-out;
}

@keyframes modalSlideIn {
  from {
    opacity: 0;
    transform: translateY(-30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.modal-title {
  font-size: 2rem;
  text-align: center;
  margin: 0 0 1.5rem 0;
  color: #333;
}

.score-box {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  margin-bottom: 1.5rem;
  padding: 1rem;
  background: #f5f5f5;
  border-radius: 8px;
}

.score-item {
  text-align: center;
}

.score-label {
  font-size: 0.9rem;
  color: #666;
  margin-bottom: 0.5rem;
}

.score-value {
  font-size: 2.5rem;
  font-weight: bold;
  color: #007bff;
}

.modal-message {
  text-align: center;
  color: #555;
  margin-bottom: 1.5rem;
  font-size: 1.1rem;
  line-height: 1.5;
}

.modal-buttons {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  align-items: center;
}
</style>
