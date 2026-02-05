<template>
  <div>
    <PlacementScreen v-if="gameState === 'placement'" />
    <PlayingScreen v-else-if="gameState === 'playing'" />
  </div>
</template>

<script setup>
import { useGameFlow } from '@/composables/useGameFlow';
import PlacementScreen from '@/components/Gameplay/PlacementScreen.vue';
import PlayingScreen from '@/components/Gameplay/PlayingScreen.vue';

const { gameState } = useGameFlow();
</script>
