import { describe, it, expect } from 'vitest';
import {
  useBattleshipsState,
  createEmptyGrid,
  createShips,
} from '@/composables/useBattleshipsState';

describe('useBattleshipsState', () => {
  it('should create a 10x10 grid', () => {
    const grid = createEmptyGrid();
    expect(grid.length).toBe(10);
    expect(grid[0].length).toBe(10);
  });

  it('should create correct ship configuration', () => {
    const ships = createShips();
    expect(ships.length).toBe(3);
    expect(ships[0].length).toBe(5);
    expect(ships[1].length).toBe(4);
  });

  it('should initialize state correctly', () => {
    const state = useBattleshipsState();
    expect(state.gameStarted.value).toBe(false);
    expect(state.isGameOver.value).toBe(false);
  });
});
