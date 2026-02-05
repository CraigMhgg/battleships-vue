import { describe, it, expect } from 'vitest';
import { ref } from 'vue';
import { placeAllShips } from '@/composables/useBattleshipsLogic';
import { useBattleshipsLogic } from '@/composables/useBattleshipsLogic';
import { createEmptyGrid } from '@/composables/useBattleshipsState';

describe('useBattleshipsLogic', () => {
  it('should place all ships correctly', () => {
    const ships = [];
    const grid = ref(createEmptyGrid());
    const result = placeAllShips(ships, grid);

    expect(result).toBe(true);
    expect(ships.length).toBe(3);
  });

  it('should register hits and misses', () => {
    const state = {
      computerGrid: ref(createEmptyGrid()),
      computerShips: ref([
        {
          length: 3,
          positions: [
            { row: 0, column: 0 },
            { row: 0, column: 1 },
            { row: 0, column: 2 },
          ],
          hitCount: 0,
          isSunk: false,
        },
      ]),
      playerGrid: ref(createEmptyGrid()),
      playerShips: ref([]),
      isGameOver: ref(false),
      playerWon: ref(false),
      playerWins: ref(0),
      computerWins: ref(0),
      message: ref(''),
    };

    state.computerGrid.value[0][0] = 'ship';
    const logic = useBattleshipsLogic(state);

    logic.firePlayerShot(0, 0);
    expect(state.computerGrid.value[0][0]).toBe('hit');

    logic.firePlayerShot(5, 5);
    expect(state.computerGrid.value[5][5]).toBe('miss');
  });
});
