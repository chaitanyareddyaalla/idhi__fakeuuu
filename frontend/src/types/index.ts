export interface Station {
  id: string;
  name: string;
  city: string;
  latitude?: number;
  longitude?: number;
  code?: string;
}

export interface Train {
  number: string;
  name: string;
  departureTime: string;
  arrivalTime: string;
  status: 'on-time' | 'delayed' | 'cancelled';
  delayMinutes?: number;
  stopsCount?: number;
}

export interface Route {
  id?: string;
  fromStation: Station;
  toStation: Station;
  trains: Train[];
  distance?: number;
  estimatedTravelTime?: string;
  stops?: Station[];
}

export interface Place {
  id: string;
  name: string;
  category: string;
  distance: number;
  description?: string;
  latitude?: number;
  longitude?: number;
  address?: string;
  rating?: number;
}

export interface User {
  id: string;
  email: string;
  name: string;
  city: string;
  stationId?: string;
  createdAt?: string;
}

export interface AuthResponse {
  token: string;
  refreshToken?: string;
  user: User;
}

export interface SearchHistory {
  id: string;
  fromStation: Station;
  toStation: Station;
  searchedAt: string;
}
