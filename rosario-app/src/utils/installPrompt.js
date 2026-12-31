// El navegador lanza «beforeinstallprompt» una sola vez, a veces antes de que
// React pinte la página, así que se guarda desde el arranque.
let promptEvent = null;
const listeners = new Set();

const notify = () => listeners.forEach((listener) => listener());

window.addEventListener('beforeinstallprompt', (event) => {
  event.preventDefault();
  promptEvent = event;
  notify();
});

window.addEventListener('appinstalled', () => {
  window.avmMedir?.('rosario_instalado');
  promptEvent = null;
  notify();
});

export const subscribe = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export const getPrompt = () => promptEvent;

export const install = async () => {
  if (!promptEvent) return;
  const event = promptEvent;
  promptEvent = null;
  await event.prompt();
  notify();
};
