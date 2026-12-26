import { create } from 'zustand';
import type { Theme, Language, Currency, User, Booking, Notification } from '../types';

interface AppState {
  theme: Theme;
  language: Language;
  currency: Currency;
  user: User | null;
  bookings: Booking[];
  favorites: string[];
  notifications: Notification[];
  sidebarOpen: boolean;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  setLanguage: (lang: Language) => void;
  setCurrency: (currency: Currency) => void;
  login: (user: User) => void;
  logout: () => void;
  addBooking: (booking: Booking) => void;
  toggleFavorite: (id: string) => void;
  addNotification: (notification: Notification) => void;
  markNotificationRead: (id: string) => void;
  setSidebarOpen: (open: boolean) => void;
}

export const useStore = create<AppState>((set) => ({
  theme: 'light',
  language: 'en',
  currency: 'USD',
  user: null,
  bookings: [],
  favorites: [],
  notifications: [
    { id: '1', title: 'Welcome to TICKETON!', message: 'Start exploring flights, trains, and events.', type: 'info', read: false, createdAt: new Date().toISOString() },
    { id: '2', title: 'Special Offer', message: 'Get 15% off on your first flight booking.', type: 'success', read: false, createdAt: new Date().toISOString() },
  ],
  sidebarOpen: false,
  setTheme: (theme) => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    set({ theme });
  },
  toggleTheme: () => {
    const newTheme = useStore.getState().theme === 'light' ? 'dark' : 'light';
    document.documentElement.classList.toggle('dark', newTheme === 'dark');
    set({ theme: newTheme });
  },
  setLanguage: (language) => set({ language }),
  setCurrency: (currency) => set({ currency }),
  login: (user) => set({ user }),
  logout: () => set({ user: null }),
  addBooking: (booking) => set((state) => ({ bookings: [booking, ...state.bookings] })),
  toggleFavorite: (id) => set((state) => ({
    favorites: state.favorites.includes(id)
      ? state.favorites.filter(f => f !== id)
      : [...state.favorites, id]
  })),
  addNotification: (notification) => set((state) => ({
    notifications: [notification, ...state.notifications]
  })),
  markNotificationRead: (id) => set((state) => ({
    notifications: state.notifications.map(n => n.id === id ? { ...n, read: true } : n)
  })),
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
}));
