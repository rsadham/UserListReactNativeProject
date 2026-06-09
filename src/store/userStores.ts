import { User } from '../types/user';
import { getUsers } from '../api/userApi';
import { create } from 'zustand';

interface UserState {
    users: User[];
    loading: boolean;
    error: string | null;
    fetchUsers: () => Promise<void>;
}

export const useUserStore = create<UserState>((set) => ({
    users: [],
    loading: false,
    error: null,

    fetchUsers: async () => {
        try {
            set({ loading: true, error: null });

            const data = await getUsers();

            set({
                users: data,
                loading: false,
            });
        } catch (error) {
            set({
                error: 'Failed to fetch users',
                loading: false,
            });
        }
    },
}));