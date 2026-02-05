export const ROWS = 10;
export const COLUMNS = 10;

export const SHIP_TYPES = [
  { length: 5, name: 'Battleship' },
  { length: 4, name: 'Destroyer 1' },
  { length: 4, name: 'Destroyer 2' },
];

export const FLEET = SHIP_TYPES.map((ship) => ship.length);

// Grid display constants
export const GRID_CELL_SIZE = 60;

// Coordinate conversion constants
export const ASCII_CODE_A = 65;
export const ASCII_CODE_BEFORE_A = 64;

// Gameplay timing
export const COMPUTER_TURN_DELAY_MS = 800;
