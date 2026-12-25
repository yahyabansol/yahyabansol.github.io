import { createContext, useContext, useSyncExternalStore } from 'react';

export const DripContext = createContext({
  mood: 'happy',
  bubble: '',
  say: () => {},
  resetDrip: () => {},
});

export function useDrip() {
  return useContext(DripContext);
}

function subscribeReducedMotion(callback) {
  if (typeof window === 'undefined' || !window.matchMedia) return () => {};
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  mq.addEventListener('change', callback);
  return () => mq.removeEventListener('change', callback);
}

function getReducedMotionSnapshot() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function useReducedMotion() {
  return useSyncExternalStore(subscribeReducedMotion, getReducedMotionSnapshot, () => false);
}

function subscribeFinePointer(callback) {
  if (typeof window === 'undefined' || !window.matchMedia) return () => {};
  const mq = window.matchMedia('(pointer: fine) and (hover: hover)');
  mq.addEventListener('change', callback);
  return () => mq.removeEventListener('change', callback);
}

function getFinePointerSnapshot() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(pointer: fine) and (hover: hover)').matches;
}

export function useFinePointer() {
  return useSyncExternalStore(subscribeFinePointer, getFinePointerSnapshot, () => false);
}
