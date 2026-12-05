import { create } from 'zustand';
const INITIAL_TARGETS = ['target-1', 'target-2', 'target-3', 'target-4', 'target-5'];
export const useGameStore = create((set) => ({
  score: 0, remaining: INITIAL_TARGETS.length, eliminated: [], scopeEnabled: false, locked: false, completed: false,
  moveX: 0, moveY: 0, fireVersion: 0,
  setLocked: (locked) => set({ locked }),
  setMove: (moveX, moveY) => set({ moveX, moveY }),
  requestFire: () => set((state) => ({ fireVersion: state.fireVersion + 1 })),
  toggleScope: () => set((state) => ({ scopeEnabled: !state.scopeEnabled })),
  eliminateTarget: (targetId) => set((state) => {
    if (state.completed || state.eliminated.includes(targetId)) return state;
    const eliminated = [...state.eliminated, targetId];
    const remaining = INITIAL_TARGETS.length - eliminated.length;
    return { eliminated, remaining, score: state.score + 100, completed: remaining === 0 };
  }),
  resetGame: () => set({ score: 0, remaining: INITIAL_TARGETS.length, eliminated: [], scopeEnabled: false, locked: false, completed: false, moveX: 0, moveY: 0, fireVersion: 0 })
}));
