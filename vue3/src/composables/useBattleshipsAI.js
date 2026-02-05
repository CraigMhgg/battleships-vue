import { ref } from 'vue';
import { ROWS, COLUMNS } from '@/config/gameConfig';

const rand = (max) => Math.floor(Math.random() * max);

export function useBattleshipsAI(playerGrid) {
  const targets = ref([]);
  const lastHit = ref(null);
  const huntDirection = ref(null);

  function getTarget() {
    if (targets.value.length) {
      return targets.value.shift();
    }

    let row, column;
    do {
      row = rand(ROWS);
      column = rand(COLUMNS);
    } while (['hit', 'miss', 'sunk'].includes(playerGrid.value[row][column]));

    return { row, column };
  }

  function onHit(row, column) {
    lastHit.value = { row, column };

    const adjacentCells = [
      { row: row - 1, column },
      { row: row + 1, column },
      { row, column: column - 1 },
      { row, column: column + 1 },
    ];

    adjacentCells.forEach((cell) => {
      if (
        cell.row >= 0 &&
        cell.row < ROWS &&
        cell.column >= 0 &&
        cell.column < COLUMNS &&
        playerGrid.value[cell.row][cell.column] === 'water'
      ) {
        targets.value.push(cell);
      }
    });
  }

  function resetHunt() {
    targets.value = [];
    lastHit.value = null;
    huntDirection.value = null;
  }

  function reset() {
    resetHunt();
  }

  return {
    getTarget,
    onHit,
    resetHunt,
    reset,
  };
}
