import { ref, onMounted, onBeforeUnmount } from 'vue';

export function useGhostShipDrag(toggleOrientation) {
  const dragging = ref(false);
  const ghostShip = ref(null);

  function onPaletteDragStart(e, ship) {
    e.dataTransfer.effectAllowed = 'move';
    // Store minimal data — we don't need full ship here
    e.dataTransfer.setData('text/plain', JSON.stringify({ type: 'palette', length: ship.length }));

    dragging.value = true;

    // Initialize ghost in current orientation (assume prop or ref for horizontal)
    ghostShip.value = {
      x: e.clientX - 20,
      y: e.clientY - 20,
      length: ship.length,
      horizontal: true,
      valid: true,
    };
  }

  onMounted(() => {
    const keyHandler = (e) => {
      if (!dragging.value) return;
      if (e.key.toLowerCase() === 'r') {
        e.preventDefault();
        toggleOrientation();

        if (ghostShip.value) {
          ghostShip.value.horizontal = !ghostShip.value.horizontal;
        }
      }
    };

    const moveHandler = (e) => {
      if (!dragging.value || !ghostShip.value) return;
      ghostShip.value.x = e.clientX - 20;
      ghostShip.value.y = e.clientY - 20;
    };

    const dragEndHandler = () => {
      dragging.value = false;
      ghostShip.value = null;
    };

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
