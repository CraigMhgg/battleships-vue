import { describe, it, expect } from 'vitest';
import { ref } from 'vue';
import { useBattleshipsAI } from '@/composables/useBattleshipsAI';
import { createEmptyGrid } from '@/composables/useBattleshipsState';

describe('useBattleshipsAI', () => {
  it('should generate valid targets', () => {
    const playerGrid = ref(createEmptyGrid());
    const ai = useBattleshipsAI(playerGrid);
    const target = ai.getTarget();

    expect(target.row).toBeGreaterThanOrEqual(0);
    expect(target.row).toBeLessThan(10);
    expect(target.column).toBeGreaterThanOrEqual(0);
    expect(target.column).toBeLessThan(10);
  });
});
