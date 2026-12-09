const listeners = new Set();

export const toast = (message, type = "success") =>
  listeners.forEach((fn) => fn({ id: Date.now() + Math.random(), message, type }));

export const onToast = (fn) => {
  listeners.add(fn);
  return () => listeners.delete(fn);
};