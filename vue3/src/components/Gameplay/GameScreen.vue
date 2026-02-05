<template>
  <div>
    <PlacementScreen v-if="gameState === 'placement'" />
    <BattleScreen v-else-if="gameState === 'playing'" />
  </div>
</template>

<script setup>
import { useGameFlow } from '@/composables/useGameFlow';
import PlacementScreen from '@/components/Gameplay/PlacementScreen.vue';
import BattleScreen from '@/components/Gameplay/BattleScreen.vue';

const { gameState } = useGameFlow();
</script>
