import {create} from 'zustand';

interface AuthSate {
  token: string | null;
  isAuthenticated: boolean;
  login: (token: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthSate>((set) => ({
  token: typeof window !== 'undefined' ? localStorage.getItem('access_token') : null,
  isAuthenticated: typeof window !== 'undefined' ? !!localStorage.getItem('access_token') : false,

  login: (token: string) => {
    localStorage.setItem('access_token', token);
    set({token: token, isAuthenticated: true});
  },

  logout: () => {
    localStorage.removeItem('access_token');
    set({token: null, isAuthenticated: false});
  },
}));