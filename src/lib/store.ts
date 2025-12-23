import {create} from 'zustand';
import Cookies from 'js-cookie';
import {COOKIE_NAME} from './constants'

interface AuthSate {
  isAuthenticated: boolean;
  login: (token: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthSate>((set) => ({
  isAuthenticated: !!Cookies.get(COOKIE_NAME),

  login: (token: string) => {
    Cookies.set(COOKIE_NAME, token, {expires: 1});
    set({isAuthenticated: true});
  },

  logout: () => {
    Cookies.remove(COOKIE_NAME);
    set({ isAuthenticated: false});
  }
}))