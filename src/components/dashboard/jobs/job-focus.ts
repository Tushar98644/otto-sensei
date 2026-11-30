// Which listed job the map points at: the row under the pointer, else the one last picked.
export type JobFocusState = { hover: string | null; picked: string | null };

export type JobFocus = {
  get: () => JobFocusState;
  subscribe: (listener: () => void) => () => void;
  set: (next: Partial<JobFocusState>) => void;
};

const NONE: JobFocusState = { hover: null, picked: null };

// A small store outside React, so hovering a row redraws the map's tip, not the whole list.
export function createJobFocus(): JobFocus {
  let state = NONE;
  const listeners = new Set<() => void>();
  return {
    get: () => state,
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    set(next) {
      const merged = { ...state, ...next };
      if (merged.hover === state.hover && merged.picked === state.picked) return;
      state = merged;
      for (const listener of listeners) listener();
    },
  };
}

export function serverFocus(): JobFocusState {
  return NONE;
}
