import { computed } from 'vue';
import { ROWS, COLUMNS } from '@/config/gameConfig';
import { isOccupied, placeAllShips } from '@/composables/useBattleshipsLogic';
import { createEmptyGrid } from '@/composables/useBattleshipsState';

export function usePlacement(state) {
  const allShipsPlaced = computed(() => state.shipsToPlace.value.every((ship) => ship.placed));

  function isShipHorizontal(ship) {
    if (ship.positions.length < 2) {
      return true;
    }
    return ship.positions[0].row === ship.positions[1].row;
  }

  function canPlaceShip(row, column, length, horizontal) {
    // Guard rails: keep ships inside the 10x10 grid
    if ((horizontal && column + length > COLUMNS) || (!horizontal && row + length > ROWS)) {
      return false;
    }

    for (let i = 0; i < length; i++) {
      const checkRow = horizontal ? row : row + i;
      const checkColumn = horizontal ? column + i : column;
      if (isOccupied(state.playerShips.value, checkRow, checkColumn)) {
        return false;
      }
    }
    return true;
  }

  function placePlayerShip(row, column, length, horizontal) {
    if (!canPlaceShip(row, column, length, horizontal)) {
      return false;
    }

    const positions = [];
    for (let i = 0; i < length; i++) {
      const rowIndex = horizontal ? row : row + i;
      const columnIndex = horizontal ? column + i : column;
      positions.push({ row: rowIndex, column: columnIndex });
      state.playerGrid.value[rowIndex][columnIndex] = 'ship';
    }

    state.playerShips.value.push({
      length,
      positions,
      hitCount: 0,
      isSunk: false,
    });

    return true;
  }

  function placeShipFromPalette(row, column, length, horizontal) {
    // Find the next unplaced ship of the requested length
    const entry = state.shipsToPlace.value.find((ship) => ship.length === length && !ship.placed);
    if (!entry) {
      state.message.value = `No available ${length}-length ship to place.`;
      return false;
    }

    const placed = placePlayerShip(row, column, length, horizontal);
    if (!placed) {
      state.message.value = 'Invalid placement. Try another location.';
      return false;
    }
    entry.placed = true;
    return true;
  }

  function removeShip(row, column) {
    const shipIndex = state.playerShips.value.findIndex((ship) =>
      ship.positions.some((position) => position.row === row && position.column === column),
    );

    if (shipIndex === -1) {
      return false;
    }

    const ship = state.playerShips.value[shipIndex];
    const shipToPlace = state.shipsToPlace.value.find(
      (shipToPlace) => shipToPlace.length === ship.length && shipToPlace.placed,
    );

    for (const position of ship.positions) {
      state.playerGrid.value[position.row][position.column] = 'water';
    }

    state.playerShips.value.splice(shipIndex, 1);

    if (shipToPlace) {
      shipToPlace.placed = false;
    }
    return true;
  }

  function moveShip(toRow, toColumn, fromRow, fromColumn) {
    const shipIndex = state.playerShips.value.findIndex((ship) =>
      ship.positions.some((position) => position.row === fromRow && position.column === fromColumn),
    );

    if (shipIndex === -1) {
      return false;
    }

    const ship = state.playerShips.value[shipIndex];
    const horizontal = isShipHorizontal(ship);
    const length = ship.length;

    clearOldPositions(ship);

    if (!canPlaceShip(toRow, toColumn, length, horizontal)) {
      restoreOldPositions(ship);
      state.message.value = 'Cannot move ship there - invalid position';
      return false;
    }

    for (let i = 0; i < length; i++) {
      const row = horizontal ? toRow : toRow + i;
      const column = horizontal ? toColumn + i : toColumn;

      for (let j = 0; j < state.playerShips.value.length; j++) {
        if (j === shipIndex) {
          continue;
        }
        if (
          state.playerShips.value[j].positions.some(
            (position) => position.row === row && position.column === column,
          )
        ) {
          restoreOldPositions(ship);
          state.message.value = 'Cannot move ship there - collision';
          return false;
        }
      }
    }

    const newPositions = [];
    for (let i = 0; i < length; i++) {
      const row = horizontal ? toRow : toRow + i;
      const column = horizontal ? toColumn + i : toColumn;
      newPositions.push({ row, column });
      state.playerGrid.value[row][column] = 'ship';
    }

    ship.positions = newPositions;
    state.message.value = 'Ship moved!';
    return true;
  }

  function areAllShipsPlaced() {
    const allPlaced = state.shipsToPlace.value.every((ship) => ship.placed);
    if (!allPlaced) {
      return false;
    }

    state.gameStarted.value = true;
    state.computerGrid.value = createEmptyGrid();
    state.computerShips.value = [];
    placeAllShips(state.computerShips.value, state.computerGrid.value);
    return true;
  }

  function resetPlacement() {
    state.playerGrid.value = createEmptyGrid();
    state.playerShips.value = [];
    state.shipsToPlace.value = state.shipsToPlace.value.map((ship) => ({ ...ship, placed: false }));
    state.isHorizontal.value = true;
    state.gameStarted.value = false;
  }

  function restoreOldPositions(ship) {
    for (const position of ship.positions) {
      state.playerGrid.value[position.row][position.column] = 'ship';
    }
  }

  function clearOldPositions(ship) {
    for (const position of ship.positions) {
      state.playerGrid.value[position.row][position.column] = 'water';
    }
  }

  return {
    allShipsPlaced,
    placeShipFromPalette,
    removeShip,
    moveShip,
    areAllShipsPlaced,
    resetPlacement,
  };
}
