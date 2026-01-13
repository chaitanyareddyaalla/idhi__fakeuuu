import { User, AuthResponse } from '@/types';
import api from './axios';

export const authAPI = {
  register: async (data: { email: string; password: string; name: string; city: string }) => {
    const response = await api.post<AuthResponse>('/auth/register', data);
    return response.data;
  },

  login: async (email: string, password: string) => {
    const response = await api.post<AuthResponse>('/auth/login', { email, password });
    return response.data;
  },

  getMe: async () => {
    const response = await api.get<User>('/auth/me');
    return response.data;
  },

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }
};

export const stationAPI = {
  search: async (query: string) => {
    const response = await api.get('/stations', {
      params: { search: query }
    });
    return response.data;
  },

  getById: async (id: string) => {
    const response = await api.get(`/stations/${id}`);
    return response.data;
  }
};

export const routeAPI = {
  search: async (fromStationId: string, toStationId: string, time?: string) => {
    const response = await api.get('/routes/search', {
      params: {
        fromStationId,
        toStationId,
        time
      }
    });
    return response.data;
  }
};

export const delayAPI = {
  getRecent: async (trainNumber: string, limit: number = 5) => {
    const response = await api.get('/delays/recent', {
      params: {
        trainNumber,
        limit
      }
    });
    return response.data;
  }
};

export const placesAPI = {
  getNearby: async (stationId: string, category?: string) => {
    const response = await api.get('/places', {
      params: {
        stationId,
        category
      }
    });
    return response.data;
  }
};
