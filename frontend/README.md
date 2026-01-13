# Local Train Routes - Frontend

A modern, production-quality frontend for the Local Train Routes app built with Next.js 14+, Tailwind CSS, and TypeScript.

## Features

✨ **Modern UI**
- Clean, minimal metro/rail-inspired design
- Responsive mobile-first layout
- Smooth animations with Framer Motion
- Light theme with excellent accessibility

🚂 **Core Functionality**
- Smart train route search with real-time suggestions
- View available trains with delay information
- Station details with nearby attractions
- Search history tracking
- User authentication and profile management

🔒 **Security**
- JWT token-based authentication
- Secure token storage
- Protected routes
- HttpOnly cookie support (fallback to localStorage)

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Components**: Custom shadcn/ui style components
- **State Management**: Zustand
- **Forms**: React Hook Form + Zod
- **Animations**: Framer Motion
- **HTTP Client**: Axios
- **Icons**: Lucide React
- **Notifications**: Sonner

## Project Structure

```
frontend/
├── src/
│   ├── app/                    # Next.js app directory
│   │   ├── layout.tsx         # Root layout
│   │   ├── page.tsx           # Home page
│   │   ├── auth/              # Auth pages
│   │   ├── dashboard/         # Dashboard page
│   │   ├── search/            # Search results page
│   │   ├── station/[id]/      # Station detail page
│   │   └── profile/           # Profile page
│   ├── components/            # React components
│   │   ├── ui/               # Reusable UI components
│   │   ├── layout/           # Layout components
│   │   ├── auth/             # Auth forms
│   │   ├── search/           # Search components
│   │   └── station/          # Station components
│   ├── lib/                  # Utilities & API
│   │   ├── axios.ts         # Axios instance
│   │   ├── api.ts           # API functions
│   │   └── utils.ts         # Helper functions
│   ├── store/               # Zustand stores
│   │   ├── auth.store.ts   # Auth state
│   │   └── route.store.ts  # Route state
│   ├── hooks/              # Custom hooks
│   ├── types/              # TypeScript types
│   └── constants/          # App constants
├── public/                 # Static assets
└── package.json           # Dependencies
```

## Getting Started

### Prerequisites
- Node.js 18+ or npm 9+
- Backend API running on `http://localhost:5000`

### Installation

1. **Install dependencies**
```bash
cd frontend
npm install
```

2. **Set up environment**
```bash
cp .env.local.example .env.local
# Update NEXT_PUBLIC_API_URL if backend is on different port
```

3. **Run development server**
```bash
npm run dev
```

4. **Open browser**
Navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
npm start
```

## API Integration

The app connects to these backend endpoints:

### Authentication
- `POST /api/v1/auth/register` - Create account
- `POST /api/v1/auth/login` - Login
- `GET /api/v1/auth/me` - Get current user

### Stations
- `GET /api/v1/stations?search=` - Search stations
- `GET /api/v1/stations/:id` - Get station details

### Routes
- `GET /api/v1/routes/search?fromStationId=&toStationId=&time=` - Search routes

### Delays
- `GET /api/v1/delays/recent?trainNumber=&limit=` - Get recent delays

### Places
- `GET /api/v1/places?stationId=&category=` - Get nearby places

## Pages & Features

### 🏠 Home Page (`/`)
- Landing page with features overview
- Call-to-action buttons
- Navigation to login/signup or dashboard

### 🔐 Authentication
- **Login** (`/auth/login`): Email/password login
- **Signup** (`/auth/signup`): Create new account
- Token stored in localStorage
- Auto-redirect if already logged in

### 📊 Dashboard (`/dashboard`)
- Welcome message with user name
- Quick search section
- Recent search history
- Quick stats (city, recent searches, status)

### 🔍 Search (`/search`)
- Station search with autocomplete
- From/To station selection
- Swap stations button
- Available trains list with:
  - Departure/arrival times
  - Status badges (on-time, delayed, cancelled)
  - Stop count
  - Delay information

### 🚉 Station Details (`/station/[id]`)
- Station header with location info
- Nearby places/attractions:
  - Category badge
  - Distance
  - Description
  - Google Maps link
- Emergency contacts
- Loading states with skeletons

### 👤 Profile (`/profile`)
- User account information
- Security details
- Logout button

## Styling & Theme

The app uses:
- **Tailwind CSS** for utility-first styling
- **Custom color scheme** optimized for train/metro theme
- **Responsive grid layouts** (mobile-first)
- **Framer Motion** for smooth transitions
- **Icons** from Lucide React

### Color Palette
- Primary: Blue (route search, main actions)
- Success: Green (on-time trains)
- Warning: Orange (delayed trains)
- Danger: Red (cancelled trains)

## State Management

### Auth Store (Zustand)
```typescript
- user: Current user data
- token: JWT token
- isAuthenticated: Login status
- login/signup/logout: Auth methods
- loadFromStorage: Hydrate from localStorage
```

### Route Store (Zustand)
```typescript
- fromStation/toStation: Selected stations
- searchResults: Found routes
- searchHistory: Previous searches
- setFromStation/setToStation: Update selections
- addToHistory: Save search
- swapStations: Reverse From/To
```

## Form Validation

Using **React Hook Form** + **Zod** for type-safe validation:
- Login form validation
- Signup form with password confirmation
- Client-side validation with error messages
- Server-side error handling

## Error Handling

- Toast notifications for errors and success
- Friendly error messages
- Fallback empty states
- Retry options for failed requests
- 401 auto-redirect to login

## Performance Optimizations

- Image optimization
- Code splitting
- Lazy loading
- Debounced search input
- Memoized components
- Optimized re-renders

## Security Features

- JWT token-based auth
- Secure token storage (localStorage with clear on logout)
- Protected routes (ProtectedRoute component)
- CORS handling
- Axios interceptors for auth headers
- Input sanitization with Zod

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Android)

## Development

### Hot Reload
Changes automatically reload in development mode

### TypeScript
Strict TypeScript configuration for type safety

### Linting
Run ESLint to check code quality

### Debugging
Use Next.js DevTools and browser DevTools

## Common Tasks

### Add a new page
1. Create folder in `src/app/`
2. Add `page.tsx`
3. Wrap with `<ProtectedRoute>` if authenticated required

### Add a new component
1. Create file in `src/components/`
2. Export as default or named export
3. Use in pages with dynamic imports if needed

### Add a new store
1. Create in `src/store/`
2. Define interface and initial state
3. Implement actions
4. Import and use with `useStoreHook()`

### Call API
1. Add endpoint in `src/lib/api.ts`
2. Use axios instance from `src/lib/axios.ts`
3. Add loading/error states
4. Use toast for notifications

## Troubleshooting

**API Connection Issues**
- Verify backend is running on port 5000
- Check `NEXT_PUBLIC_API_URL` in `.env.local`
- Check CORS headers from backend

**Authentication Issues**
- Clear localStorage
- Check token expiration
- Verify login response includes token

**Build Issues**
- Delete `.next` folder and rebuild
- Clear node_modules and reinstall
- Check TypeScript errors with `npm run build`

## License

Private project - All rights reserved

## Support

For issues or questions about the frontend:
1. Check the README in the root project
2. Review code comments
3. Check API endpoint documentation
4. Verify backend is running and responsive
