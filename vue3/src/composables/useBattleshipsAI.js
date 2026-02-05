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

    const adjacent = [
      { row: row - 1, column },
      { row: row + 1, column },
      { row, column: column - 1 },
      { row, column: column + 1 },
    ];

    adjacent.forEach((a) => {
      if (
        a.row >= 0 &&
        a.row < ROWS &&
        a.column >= 0 &&
        a.column < COLUMNS &&
        playerGrid.value[a.row][a.column] === 'water'
      ) {
        // Queue adjacent cells so we keep hunting the ship after a hit
        targets.value.push(a);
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
