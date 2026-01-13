# Frontend Quick Start Guide

## 📦 Installation

```bash
cd frontend
npm install
```

This will install all dependencies including:
- Next.js 14+ with TypeScript
- Tailwind CSS for styling
- Zustand for state management
- React Hook Form + Zod for forms
- Framer Motion for animations
- Axios for API calls
- Sonner for notifications

## 🚀 Running the App

### Development Mode
```bash
npm run dev
```

The app will be available at `http://localhost:3000`

Changes will hot-reload automatically.

### Production Build
```bash
npm run build
npm start
```

## 🔧 Configuration

### Backend API URL

The app expects the backend to run on `http://localhost:5000`.

To change this, edit `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://your-backend-url/api/v1
```

## 📋 First Steps

1. **Start the Backend**
   ```bash
   cd backend
   npm install
   npm run dev
   ```

2. **Start the Frontend**
   ```bash
   cd frontend
   npm run dev
   ```

3. **Open Browser**
   Navigate to `http://localhost:3000`

4. **Create Account**
   - Click "Sign Up" on the homepage
   - Enter email, password, name, and select city (Chennai)
   - Click "Sign Up"

5. **Search for Routes**
   - Go to Dashboard
   - Select "From" station (e.g., "Chennai Central")
   - Select "To" station (e.g., "Chepauk")
   - Click "Search Routes"
   - View available trains with delays and timings

6. **Explore Stations**
   - Click on any station in search results
   - View nearby attractions
   - See emergency contacts

## 🎨 App Features

### Authentication Pages
- **Login** (`/auth/login`) - Email/password authentication
- **Signup** (`/auth/signup`) - Create new account
- Tokens stored in localStorage
- Auto-redirect if already logged in

### Main Pages
- **Home** (`/`) - Landing page with features
- **Dashboard** (`/dashboard`) - Main search interface, recent searches
- **Search** (`/search`) - Route search results
- **Station** (`/station/[id]`) - Station details with attractions
- **Profile** (`/profile`) - User profile and settings

### Key Components
- **SearchBar** - Station search with autocomplete
- **RouteResults** - Displays available trains
- **TrainCard** - Individual train info with delays
- **PlacesNearby** - Attractions near destination
- **StationHeader** - Station details banner

## 📁 Project Structure

```
frontend/
├── src/
│   ├── app/                  # Next.js pages
│   ├── components/          # React components
│   │   ├── ui/             # Basic UI components
│   │   ├── layout/         # Navbar, Footer, ProtectedRoute
│   │   ├── auth/           # Login/Signup forms
│   │   ├── search/         # Search functionality
│   │   └── station/        # Station details
│   ├── lib/                # Utilities & API
│   │   ├── axios.ts       # HTTP client config
│   │   ├── api.ts         # API endpoints
│   │   └── utils.ts       # Helper functions
│   ├── store/             # Zustand state
│   ├── hooks/             # Custom hooks
│   ├── types/             # TypeScript types
│   └── constants/         # App constants
├── package.json           # Dependencies
├── next.config.ts        # Next.js config
├── tailwind.config.ts    # Tailwind CSS config
└── tsconfig.json         # TypeScript config
```

## 🔌 API Endpoints Used

The app connects to these backend endpoints:

```
POST   /auth/register       - Create account
POST   /auth/login          - Login
GET    /auth/me             - Get current user
GET    /stations?search=    - Search stations
GET    /stations/:id        - Get station details
GET    /routes/search?...   - Search routes
GET    /delays/recent?...   - Get train delays
GET    /places?stationId=   - Get nearby places
```

## 🎯 Usage Examples

### Search for Trains
1. Go to Dashboard
2. Select "Chennai Central" in "From" field
3. Select "Chepauk" in "To" field
4. Click "Search Routes"
5. View available trains with status

### View Station Details
1. From search results or dashboard
2. Click on any station
3. View nearby attractions with distances
4. Click "View on Maps" to open Google Maps

### Check Profile
1. Click user name in navbar
2. Click "Profile"
3. View account info
4. Click "Logout" to sign out

## 🐛 Troubleshooting

### Backend Connection Failed
- Make sure backend is running on `http://localhost:5000`
- Check `.env.local` has correct `NEXT_PUBLIC_API_URL`
- Check backend CORS settings allow frontend origin

### Login Not Working
- Clear browser localStorage
- Check backend authentication endpoint
- Verify email/password format

### Styles Not Loading
- Clear `.next` folder: `rm -r .next`
- Rebuild: `npm run build`

### API Calls Failing
- Check Network tab in browser DevTools
- Verify backend endpoints match API file
- Check request/response format

## 📚 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com)
- [Zustand](https://github.com/pmndrs/zustand)
- [React Hook Form](https://react-hook-form.com)
- [Framer Motion](https://www.framer.com/motion)

## 🚦 Development Commands

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm start        # Start production server
npm run lint     # Run ESLint
```

## 📝 Notes

- All components use TypeScript for type safety
- Forms validated with Zod schemas
- State managed with Zustand
- Animations smooth with Framer Motion
- Mobile-responsive with Tailwind CSS
- Toast notifications with Sonner
- Icons from Lucide React

## ✅ Checklist Before Deployment

- [ ] Backend is running and accessible
- [ ] `.env.local` has correct API URL
- [ ] All pages load without errors
- [ ] Can login and create account
- [ ] Route search works
- [ ] Station details load properly
- [ ] Mobile layout is responsive

## 🤝 Support

If you encounter issues:
1. Check console for error messages
2. Review Network tab in DevTools
3. Verify backend is running
4. Check API endpoint configuration
5. Clear cache and rebuild

Happy commuting! 🚂
