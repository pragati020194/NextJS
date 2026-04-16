import { create } from 'zustand';

export const useCandidateStore = create((set) => ({
    selected: null,
    setSelected: (c: any) => set({ selected: c }),
}));