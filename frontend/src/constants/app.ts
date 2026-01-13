export const APP_NAME = 'Local Train Routes';
export const APP_DESCRIPTION = 'Find trains and explore stations in Chennai';

export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1';

export const ROUTES = {
  HOME: '/',
  LOGIN: '/auth/login',
  SIGNUP: '/auth/signup',
  DASHBOARD: '/dashboard',
  SEARCH: '/search',
  STATION: (id: string) => `/station/${id}`,
  PROFILE: '/profile'
};

export const DELAY_STATUS = {
  ON_TIME: 'on-time',
  DELAYED: 'delayed',
  CANCELLED: 'cancelled'
};

export const PLACE_CATEGORIES = {
  LANDMARK: 'landmark',
  MUSEUM: 'museum',
  PARK: 'park',
  TEMPLE: 'temple',
  SHOPPING: 'shopping',
  RESTAURANT: 'restaurant',
  HOSPITAL: 'hospital',
  SCHOOL: 'school'
};
