"use client";

import { useCallback, useSyncExternalStore } from "react";

const hiddenSources = new Set<string>();
const listeners = new Set<() => void>();

const emitChange = () => {
  listeners.forEach((listener) => listener());
};

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

const getSnapshot = () => hiddenSources.size > 0;
const getServerSnapshot = () => false;

export function useNavbarVisibility() {
  const hideNavbar = useCallback((sourceId: string) => {
    if (hiddenSources.has(sourceId)) return;
    hiddenSources.add(sourceId);
    emitChange();
  }, []);

  const showNavbar = useCallback((sourceId: string) => {
    if (!hiddenSources.delete(sourceId)) return;
    emitChange();
  }, []);

  return { hideNavbar, showNavbar };
}

export function useNavbarHidden() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
