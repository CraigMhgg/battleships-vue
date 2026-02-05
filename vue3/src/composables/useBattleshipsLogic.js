import { ROWS, COLUMNS, FLEET } from '@/config/gameConfig';

const inBounds = (r, c) => r >= 0 && r < ROWS && c >= 0 && c < COLUMNS;

const coordToString = (r, c) => String.fromCharCode(65 + r) + (c + 1);

export function isOccupied(shipsArray, r, c) {
  return shipsArray.some((ship) => ship.positions.some((p) => p.row === r && p.column === c));
}

export function tryPlaceShip(shipsArray, length) {
  for (let attempt = 0; attempt < 300; attempt++) {
    const horizontal = Math.random() < 0.5;
    const maxRow = horizontal ? ROWS - 1 : ROWS - length;
    const maxColumn = horizontal ? COLUMNS - length : COLUMNS - 1;

    const startRow = Math.floor(Math.random() * (maxRow + 1));
    const startColumn = Math.floor(Math.random() * (maxColumn + 1));

    const positions = [];

    for (let i = 0; i < length; i++) {
      const r = horizontal ? startRow : startRow + i;
      const c = horizontal ? startColumn + i : startColumn;

      if (isOccupied(shipsArray, r, c)) break;
      positions.push({ row: r, column: c });
    }

    if (positions.length === length) {
      shipsArray.push({
        length,
        positions,
        hitCount: 0,
        isSunk: false,
      });
      return true;
    }
  }
  return false;
}

export function placeAllShips(shipsArray, grid) {
  for (const length of FLEET) {
    if (!tryPlaceShip(shipsArray, length)) {
      console.warn(`Failed to place ship of length ${length}`);
      return false;
    }
  }

  // Handle both reactive refs and plain arrays
  const gridValue = grid.value || grid;
  for (const ship of shipsArray) {
    for (const pos of ship.positions) {
      gridValue[pos.row][pos.column] = 'ship';
    }
  }

  return true;
}

function fireAt(grid, ships, row, column) {
  const cell = grid.value[row][column];
  if (cell === 'hit' || cell === 'miss' || cell === 'sunk') {
    return { alreadyShot: true, hit: false, sunk: false };
  }

  let hitShip = null;

  for (const ship of ships.value) {
    if (ship.positions.some((p) => p.row === row && p.column === column)) {
      ship.hitCount++;
      const wasSunk = ship.hitCount === ship.length;

      if (wasSunk) {
        ship.isSunk = true;
        // Mark all positions of the sunk ship
        for (const pos of ship.positions) {
          grid.value[pos.row][pos.column] = 'sunk';
        }
      } else {
        grid.value[row][column] = 'hit';
      }

      hitShip = ship;
      break;
    }
  }

  if (!hitShip) {
    grid.value[row][column] = 'miss';
  }

  return {
    hit: !!hitShip,
    sunk: hitShip?.isSunk ?? false,
    ship: hitShip,
    alreadyShot: false,
  };
}

export function useBattleshipsLogic(state) {
  function firePlayerShot(row, column) {
    if (state.isGameOver.value) return;
    if (!inBounds(row, column)) return;

    const result = fireAt(state.computerGrid, state.computerShips, row, column);

    if (result.alreadyShot) {
      state.message.value = `Already fired at ${coordToString(row, column)}`;
      return result;
    }

    if (result.sunk) {
      state.message.value = `You sunk the computer's ship at ${coordToString(row, column)}!`;
    } else if (result.hit) {
      state.message.value = `You hit at ${coordToString(row, column)}!`;
    } else {
      state.message.value = `Miss at ${coordToString(row, column)}.`;
    }

    if (state.computerShips.value.every((s) => s.isSunk)) {
      state.isGameOver.value = true;
      state.playerWon.value = true;
      state.playerWins.value++;
      state.message.value = 'You won! All computer ships sunk!';
    }

    return result;
  }

  function fireComputerShot(row, column) {
    const result = fireAt(state.playerGrid, state.playerShips, row, column);

    if (result.alreadyShot) return;

    // Always set message so toast feedback is triggered
    if (result.sunk) {
      state.message.value = `Computer sunk your ship at ${coordToString(row, column)}!`;
    } else if (result.hit) {
      state.message.value = `Computer hit you at ${coordToString(row, column)}!`;
    } else {
      state.message.value = `Computer missed at ${coordToString(row, column)}. Your turn!`;
    }

    if (state.playerShips.value.every((s) => s.isSunk)) {
      state.isGameOver.value = true;
      state.playerWon.value = false;
      state.computerWins.value++;
      state.message.value = 'Game over! Computer sunk all your ships.';
    }

    return result;
  }

  return {
    firePlayerShot,
    fireComputerShot,
  };
}
