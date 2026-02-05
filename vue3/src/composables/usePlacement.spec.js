import { describe, it, expect, beforeEach } from 'vitest';
import { usePlacement } from './usePlacement';
import { useBattleshipsState } from './useBattleshipsState';

describe('usePlacement', () => {
  let state;
  let placement;

  beforeEach(() => {
    state = useBattleshipsState();
    state.resetRoundState();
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

    const result = placement.confirmPlacement();
    expect(result).toBe(true);
    expect(state.gameStarted.value).toBe(true);
  });
});
