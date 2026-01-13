import { create } from 'zustand';
import { Station, Route, SearchHistory } from '@/types';

interface RouteState {
  fromStation: Station | null;
  toStation: Station | null;
  searchTime?: string;
  searchResults: Route[];
  loading: boolean;
  error: string | null;
  searchHistory: SearchHistory[];

  setFromStation: (station: Station | null) => void;
  setToStation: (station: Station | null) => void;
  setSearchTime: (time?: string) => void;
  setSearchResults: (routes: Route[]) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  clearError: () => void;
  swapStations: () => void;
  addToHistory: () => void;
  clearSearch: () => void;
  loadHistoryFromStorage: () => void;
}

export const useRouteStore = create<RouteState>((set) => ({
  fromStation: null,
  toStation: null,
  searchTime: undefined,
  searchResults: [],
  loading: false,
  error: null,
  searchHistory: [],

  setFromStation: (station: Station | null) => {
    set({ fromStation: station });
  },

  setToStation: (station: Station | null) => {
    set({ toStation: station });
  },

  setSearchTime: (time?: string) => {
    set({ searchTime: time });
  },

  setSearchResults: (routes: Route[]) => {
    set({ searchResults: routes });
  },

  setLoading: (loading: boolean) => {
    set({ loading });
  },

  setError: (error: string | null) => {
    set({ error });
  },

  clearError: () => {
    set({ error: null });
  },

  swapStations: () => {
    set((state) => ({
      fromStation: state.toStation,
      toStation: state.fromStation
    }));
  },

  addToHistory: () => {
    set((state) => {
      if (!state.fromStation || !state.toStation) return state;

      const newHistory: SearchHistory = {
        id: Date.now().toString(),
        fromStation: state.fromStation,
        toStation: state.toStation,
        searchedAt: new Date().toISOString()
      };

      const updated = [newHistory, ...state.searchHistory].slice(0, 10);
      if (typeof window !== 'undefined') {
        localStorage.setItem('searchHistory', JSON.stringify(updated));
      }
      return { searchHistory: updated };
    });
  },

  clearSearch: () => {
    set({
      fromStation: null,
      toStation: null,
      searchTime: undefined,
      searchResults: [],
      error: null
    });
  },

  loadHistoryFromStorage: () => {
    if (typeof window === 'undefined') return;
    const history = localStorage.getItem('searchHistory');
    if (history) {
      try {
        set({ searchHistory: JSON.parse(history) });
      } catch (error) {
        localStorage.removeItem('searchHistory');
      }
    }
  }
}));
