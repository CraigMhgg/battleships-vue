import { ref } from 'vue';
import { ROWS, COLUMNS, SHIP_TYPES } from '@/config/gameConfig';

export { ROWS, COLUMNS };

export const createEmptyGrid = () =>
  Array.from({ length: ROWS }, () => Array(COLUMNS).fill('water'));

export const createShips = () => [
  { length: 5, name: 'Battleship', positions: [], hitCount: 0, isSunk: false },
  { length: 4, name: 'Destroyer #1', positions: [], hitCount: 0, isSunk: false },
  { length: 4, name: 'Destroyer #2', positions: [], hitCount: 0, isSunk: false },
];

const createShipsToPlace = () => SHIP_TYPES.map((ship) => ({ ...ship, placed: false }));

const playerGrid = ref(createEmptyGrid());
const computerGrid = ref(createEmptyGrid());
const playerShips = ref([]);
const computerShips = ref([]);
const shipsToPlace = ref(createShipsToPlace());
const isHorizontal = ref(true);
const gameStarted = ref(false);
const message = ref('');
const isGameOver = ref(false);
const playerWon = ref(false);
const playerWins = ref(0);
const computerWins = ref(0);

function resetRoundState() {
  playerGrid.value = createEmptyGrid();
  computerGrid.value = createEmptyGrid();
  playerShips.value = [];
  computerShips.value = [];
  shipsToPlace.value = createShipsToPlace();
  isHorizontal.value = true;
  gameStarted.value = false;
  isGameOver.value = false;
  playerWon.value = false;
}

export function useBattleshipsState() {
  return {
    playerGrid,
    computerGrid,
    playerShips,
    computerShips,
    shipsToPlace,
    isHorizontal,
    gameStarted,
    message,
    isGameOver,
    playerWon,
    playerWins,
    computerWins,
    resetRoundState,
  };
}
