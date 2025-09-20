import create from "zustand";

type User = { id: string; email: string; name?: string } | null;

type State = {
  user: User;
  setUser: (u: User) => void;
  clear: () => void;
};

export const useAuth = create<State>((set) => ({
  user: null,
  setUser: (u) => set({ user: u }),
  clear: () => set({ user: null })
}));