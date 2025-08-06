import create from 'zustand';

interface UserState {
  users: any[];
  addUser: (user: any) => void;
}

export const useUserStore = create<UserState>((set) => ({
  users: [],
  addUser: (user) => set((state) => ({ users: [...state.users, user] })),
}));