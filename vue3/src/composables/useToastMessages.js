import { watch } from 'vue';

export function useToastMessages(gameMessage, toastRef) {
  watch(gameMessage, (newMsg) => {
    if (newMsg && toastRef.value && shouldToastMessage(newMsg)) {
      const type = getMessageType(newMsg);
      toastRef.value.handleAddToast(newMsg, type, 4000);
    }
  });
}

function shouldToastMessage(message) {
  const lowerMsg = message.toLowerCase();
  return (
    lowerMsg.includes('sunk') ||
    lowerMsg.startsWith('computer') ||
    lowerMsg.includes('already fired') ||
    lowerMsg.startsWith('you ') ||
    lowerMsg.startsWith('miss at')
  );
}

function getMessageType(message) {
  const lowerMsg = message.toLowerCase();

  if (lowerMsg.includes('miss')) return 'info';
  if (lowerMsg.includes('sunk')) return 'success';
  if (lowerMsg.includes('lost')) return 'error';
  if (lowerMsg.includes('won')) return 'success';

  return 'info';
}
