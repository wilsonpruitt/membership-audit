"use client";

import { useCallback, useSyncExternalStore } from "react";

// Backed by useSyncExternalStore rather than a load-on-mount effect, so this never
// synchronously calls setState inside an effect (React's cascading-render trap) and
// server/client snapshots stay consistent. A small in-memory cache keeps getSnapshot's
// return value referentially stable between calls, which useSyncExternalStore requires.
const listeners = new Map<string, Set<() => void>>();
const cache = new Map<string, unknown>();

function getListeners(key: string): Set<() => void> {
  let set = listeners.get(key);
  if (!set) {
    set = new Set();
    listeners.set(key, set);
  }
  return set;
}

function readFromStorage<T>(key: string, initial: T): T {
  if (cache.has(key)) return cache.get(key) as T;
  let value = initial;
  try {
    const raw = window.localStorage.getItem(key);
    if (raw) value = JSON.parse(raw) as T;
  } catch {
    // corrupted/unavailable storage — fall back to initial value silently
  }
  cache.set(key, value);
  return value;
}

function writeToStorage<T>(key: string, value: T) {
  cache.set(key, value);
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // storage full/unavailable — in-memory cache still holds it for this session
  }
  getListeners(key).forEach((listener) => listener());
}

// Session convenience only — still fully client-side, no server, no accounts. Lets a
// church's in-progress audit survive a page reload without standing up a database.
export function useLocalStorageState<T>(key: string, initial: T) {
  const subscribe = useCallback((onStoreChange: () => void) => {
    const set = getListeners(key);
    set.add(onStoreChange);
    return () => set.delete(onStoreChange);
  }, [key]);

  const getSnapshot = useCallback(() => readFromStorage(key, initial), [key, initial]);
  const getServerSnapshot = useCallback(() => initial, [initial]);

  const value = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setValue = useCallback(
    (update: T | ((prev: T) => T)) => {
      const prev = readFromStorage(key, initial);
      const next = typeof update === "function" ? (update as (prev: T) => T)(prev) : update;
      writeToStorage(key, next);
    },
    [key, initial]
  );

  return [value, setValue] as const;
}
