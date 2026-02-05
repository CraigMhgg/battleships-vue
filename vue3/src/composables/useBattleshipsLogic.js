import { ROWS, COLUMNS, FLEET, ASCII_CODE_A } from '@/config/gameConfig';

const MAX_PLACEMENT_ATTEMPTS = 300;

const inBounds = (row, column) => row >= 0 && row < ROWS && column >= 0 && column < COLUMNS;

const coordToString = (row, column) => String.fromCharCode(ASCII_CODE_A + row) + (column + 1);

const shipHasPosition = (ship, row, column) =>
  ship.positions.some((position) => position.row === row && position.column === column);

export function isOccupied(shipsArray, row, column) {
  return shipsArray.some((ship) => shipHasPosition(ship, row, column));
}

export function tryPlaceShip(shipsArray, length) {
  for (let attempt = 0; attempt < MAX_PLACEMENT_ATTEMPTS; attempt++) {
    const horizontal = Math.random() < 0.5;
    const maxRow = horizontal ? ROWS - 1 : ROWS - length;
    const maxColumn = horizontal ? COLUMNS - length : COLUMNS - 1;

    const startRow = Math.floor(Math.random() * (maxRow + 1));
    const startColumn = Math.floor(Math.random() * (maxColumn + 1));

    const positions = [];

    for (let i = 0; i < length; i++) {
      const row = horizontal ? startRow : startRow + i;
      const column = horizontal ? startColumn + i : startColumn;

      if (isOccupied(shipsArray, row, column)) break;
      positions.push({ row, column });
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

  const gridValue = grid.value || grid;
  for (const ship of shipsArray) {
    for (const position of ship.positions) {
      gridValue[position.row][position.column] = 'ship';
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
    if (shipHasPosition(ship, row, column)) {
      ship.hitCount++;
      const wasSunk = ship.hitCount === ship.length;

      if (wasSunk) {
        ship.isSunk = true;
        // Mark all positions of the sunk ship
        for (const position of ship.positions) {
          grid.value[position.row][position.column] = 'sunk';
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
  function setResultMessage(result, row, column, isPlayer) {
    const coord = coordToString(row, column);
    const actor = isPlayer ? 'You' : 'Computer';
    const target = isPlayer ? "the computer's" : 'your';

    if (result.sunk) {
      state.message.value = `${actor} sunk ${target} ship at ${coord}!`;
    } else if (result.hit) {
      state.message.value = isPlayer ? `You hit at ${coord}!` : `Computer hit you at ${coord}!`;
    } else {
      state.message.value = isPlayer
        ? `Miss at ${coord}.`
        : `Computer missed at ${coord}. Your turn!`;
    }
  }

  function checkGameOver(ships, isPlayerVictory, winCounter, victoryMessage) {
    if (ships.value.every((ship) => ship.isSunk)) {
      state.isGameOver.value = true;
      state.playerWon.value = isPlayerVictory;
      winCounter.value++;
      state.message.value = victoryMessage;
    }
  }

  function firePlayerShot(row, column) {
    if (state.isGameOver.value || !inBounds(row, column)) {
      return;
    }

    const result = fireAt(state.computerGrid, state.computerShips, row, column);

    if (result.alreadyShot) {
      state.message.value = `Already fired at ${coordToString(row, column)}`;
      return result;
    }

    setResultMessage(result, row, column, true);
    checkGameOver(state.computerShips, true, state.playerWins, 'You won! All computer ships sunk!');
    return result;
  }

  function fireComputerShot(row, column) {
    const result = fireAt(state.playerGrid, state.playerShips, row, column);

    if (result.alreadyShot) {
      return;
    }

    setResultMessage(result, row, column, false);
    checkGameOver(
      state.playerShips,
      false,
      state.computerWins,
      'Game over! Computer sunk all your ships.',
    );

    return result;
  }

  return {
    firePlayerShot,
    fireComputerShot,
  };
}
