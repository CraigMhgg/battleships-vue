import { ref, onMounted, onBeforeUnmount } from 'vue';

// Offset to center the ghost ship preview on the cursor
const CURSOR_OFFSET = 20;

export function useGhostShipDrag(toggleOrientation) {
  const dragging = ref(false);
  const ghostShip = ref(null);

  function onPaletteDragStart(event, ship) {
    event.dataTransfer.effectAllowed = 'move';
    event.dataTransfer.setData(
      'text/plain',
      JSON.stringify({ type: 'palette', length: ship.length }),
    );

    dragging.value = true;

    ghostShip.value = {
      x: event.clientX - CURSOR_OFFSET,
      y: event.clientY - CURSOR_OFFSET,
      length: ship.length,
      horizontal: true,
      valid: true,
    };
  }

  onMounted(() => {
    function keyHandler(event) {
      if (!dragging.value) {
        return;
      }
      if (event.key.toLowerCase() === 'r') {
        event.preventDefault();
        toggleOrientation();

        if (ghostShip.value) {
          ghostShip.value.horizontal = !ghostShip.value.horizontal;
        }
      }
    }

    function moveHandler(event) {
      if (!dragging.value || !ghostShip.value) {
        return;
      }
      ghostShip.value.x = event.clientX - CURSOR_OFFSET;
      ghostShip.value.y = event.clientY - CURSOR_OFFSET;
    }

    function dragEndHandler() {
      dragging.value = false;
      ghostShip.value = null;
    }

    window.addEventListener('keydown', keyHandler);
    window.addEventListener('dragover', moveHandler);
    window.addEventListener('dragend', dragEndHandler);

    onBeforeUnmount(() => {
      window.removeEventListener('keydown', keyHandler);
      window.removeEventListener('dragover', moveHandler);
      window.removeEventListener('dragend', dragEndHandler);
    });
  });

  return {
    dragging,
    ghostShip,
    onPaletteDragStart,
  };
}
