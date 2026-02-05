import { describe, it, expect, beforeEach } from 'vitest';
import { usePlacement } from '@/composables/usePlacement';
import { useBattleshipsState } from '@/composables/useBattleshipsState';

describe('usePlacement', () => {
  let state;
  let placement;

  beforeEach(() => {
    state = useBattleshipsState();
    state.resetGameState();
    placement = usePlacement(state);
  });

  it('should place ships from palette', () => {
    const result = placement.placeShipFromPalette(0, 0, 5, true);
    expect(result).toBe(true);
    expect(state.playerShips.value.length).toBe(1);
  });

  it('should start game after all ships placed', () => {
    placement.placeShipFromPalette(0, 0, 5, true);
    placement.placeShipFromPalette(2, 0, 4, true);
    placement.placeShipFromPalette(4, 0, 4, true);

    const result = placement.areAllShipsPlaced();
    expect(result).toBe(true);
    expect(state.gameStarted.value).toBe(true);
  });
});
