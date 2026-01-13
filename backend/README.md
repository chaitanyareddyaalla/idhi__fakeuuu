# Chennai Local Train Routes Backend

Production-ready backend for Chennai Local Train Routes app built with Node.js, Express, MongoDB, and TypeScript.

## Features

- **Route Search**: Find routes between stations with direct and interchange options
- **Train Schedules**: Access complete train schedules and real-time information
- **Delay Reporting**: Report and track train delays
- **ETA Prediction**: Predict estimated arrival times based on historical delays
- **Famous Places**: Discover attractions near stations
- **Emergency Services**: Find hospitals, police, and help desks near stations
- **User Management**: Save routes and manage preferences
- **JWT Authentication**: Secure user authentication
- **Rate Limiting**: API rate limiting and protection
- **Swagger Documentation**: Complete API documentation

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Language**: TypeScript
- **Validation**: Zod
- **Authentication**: JWT (jsonwebtoken)
- **Security**: Helmet, CORS, bcryptjs
- **Documentation**: Swagger/OpenAPI
- **Logging**: Morgan, Custom Logger

## Project Structure

```
backend/
├── src/
│   ├── config/           # Configuration files
│   ├── constants/        # App constants
│   ├── middlewares/      # Express middlewares
│   ├── utils/            # Utility functions
│   ├── modules/          # Feature modules
│   │   ├── auth/        # Authentication
│   │   ├── stations/    # Train stations
│   │   ├── trains/      # Train schedules
│   │   ├── routes/      # Route search (most important)
│   │   ├── delays/      # Delay reporting
│   │   ├── places/      # Famous places
│   │   ├── emergency/   # Emergency services
│   │   └── users/       # User management
│   ├── seed/            # Database seeding
│   ├── app.ts           # Express app setup
│   └── server.ts        # Server entry point
├── package.json
├── tsconfig.json
└── .env.example
```

## Installation

### Prerequisites

- Node.js 18+
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Setup

1. **Install dependencies**
   ```bash
   cd backend
   npm install
   ```

2. **Create environment file**
   ```bash
   cp .env.example .env
   ```
   Update `.env` with your configuration:
   ```
   MONGODB_URI=mongodb://localhost:27017/chennai-train-routes
   PORT=5000
   NODE_ENV=development
   JWT_SECRET=your-super-secret-key-here
   JWT_EXPIRE=7d
   LOG_LEVEL=debug
   CORS_ORIGIN=http://localhost:3000,http://localhost:3001
   ```

3. **Start MongoDB**
   ```bash
   mongod
   ```

4. **Run in development**
   ```bash
   npm run dev
   ```

5. **Seed database (optional)**
   ```bash
   npm run seed
   ```

## API Endpoints

### Authentication
- `POST /api/v1/auth/register` - Register new user
- `POST /api/v1/auth/login` - Login user
- `GET /api/v1/auth/me` - Get current user profile

### Stations
- `GET /api/v1/stations` - Search stations with pagination
- `GET /api/v1/stations/:id` - Get station details
- `GET /api/v1/stations/nearby/search` - Find nearby stations

### Trains
- `GET /api/v1/trains` - Search trains with filters
- `GET /api/v1/trains/:trainNumber` - Get train details
- `GET /api/v1/trains/:trainNumber/schedule` - Get full schedule

### Routes (Most Important)
- `GET /api/v1/routes/search` - Search routes between stations
  - Returns direct trains and interchange options
  - Includes stops, estimated time, delays
- `GET /api/v1/routes/eta` - Calculate ETA for journey

### Delays
- `POST /api/v1/delays/report` - Report train delay
- `GET /api/v1/delays/recent` - Get recent delay reports

### Places
- `GET /api/v1/places` - Get famous places near station
- `GET /api/v1/places/nearby/search` - Find nearby attractions

### Emergency Services
- `GET /api/v1/emergency` - Get emergency services near station
- `GET /api/v1/emergency/nearby/search` - Find nearby hospitals/police

### Users
- `PATCH /api/v1/users/preferences` - Update user preferences
- `POST /api/v1/users/save-route` - Save route
- `GET /api/v1/users/saved-routes` - Get saved routes

## API Documentation

Visit `http://localhost:5000/api-docs` for interactive Swagger documentation

## Sample Requests

### Register User
```bash
curl -X POST http://localhost:5000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Search Routes
```bash
curl "http://localhost:5000/api/v1/routes/search?fromStationId=<id>&toStationId=<id>&time=0800"
```

### Report Delay
```bash
curl -X POST http://localhost:5000/api/v1/delays/report \
  -H "Content-Type: application/json" \
  -d '{
    "trainNumber": "36022",
    "stationId": "<id>",
    "delayMinutes": 15,
    "reason": "Track maintenance"
  }'
```

### Get Nearby Stations
```bash
curl "http://localhost:5000/api/v1/stations/nearby/search?lat=13.1547&lng=80.2811&radiusKm=5"
```

## Database Schema

### Stations
- stationCode (unique)
- stationName
- city (default: Chennai)
- geo (GeoJSON Point)
- tags (junction, terminal, metroConnect)

### TrainSchedules
- trainNumber (unique)
- trainName
- direction (UP/DOWN)
- type (SLOW/FAST)
- runsOn (days array)
- stops (array with station, times, distance)

### DelayReports
- trainNumber
- stationId
- delayMinutes
- reason
- reportedBy (optional user)
- createdAt (indexed)

### Users
- name, email, password
- savedRoutes (array)
- preferences (defaultStation, frequentStations)

### FamousPlaces
- name, category
- nearStationId
- geo (GeoJSON Point)
- description

### EmergencyServices
- type (hospital/police/helpdesk)
- name, contact, address
- nearStationId
- geo (GeoJSON Point)
- is24x7

## Architecture

### Clean Architecture Principles
- **Controllers**: Handle HTTP requests/responses
- **Services**: Contain business logic
- **Models**: Define schemas and indexes
- **Validation**: Zod schemas for input validation
- **Middlewares**: Cross-cutting concerns
- **Utils**: Reusable helper functions

### Error Handling
- Centralized error middleware
- Custom AppError class
- Proper HTTP status codes
- Meaningful error messages

### Response Format
```json
{
  "success": true,
  "message": "Success message",
  "data": {},
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 100,
    "pages": 5
  }
}
```

## Scripts

```bash
npm run dev       # Start development server with hot reload
npm run build     # Build TypeScript to JavaScript
npm start         # Start production server
npm run seed      # Seed database with Chennai data
npm run lint      # Run ESLint
```

## Production Deployment

1. **Build**
   ```bash
   npm run build
   ```

2. **Set environment**
   ```bash
   NODE_ENV=production
   ```

3. **Start**
   ```bash
   npm start
   ```

### Docker (optional)
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --production
COPY dist ./dist
EXPOSE 5000
CMD ["npm", "start"]
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| MONGODB_URI | MongoDB connection string | mongodb://localhost:27017/chennai-train-routes |
| PORT | Server port | 5000 |
| NODE_ENV | Environment | development |
| JWT_SECRET | JWT signing key | (change in production) |
| JWT_EXPIRE | Token expiry | 7d |
| LOG_LEVEL | Logging level | debug |
| CORS_ORIGIN | Allowed CORS origins | http://localhost:3000,http://localhost:3001 |

## Performance Optimizations

- MongoDB indexes on frequently queried fields
- Geospatial queries for location-based searches
- Request rate limiting
- Pagination support
- Efficient delay prediction with 7-day lookback
- Connection pooling (Mongoose default)

## Security

- JWT token-based authentication
- Password hashing with bcryptjs
- Helmet for HTTP headers
- CORS configuration
- Rate limiting
- Input validation with Zod
- SQL injection prevention (MongoDB)

## Future Enhancements

- Real-time WebSocket updates for train positions
- Machine learning for better ETA prediction
- Support for multiple cities
- Mobile app backend optimizations
- Caching layer (Redis)
- Advanced analytics dashboard
- Integration with actual Indian Railway API

## Contributing

Follow these guidelines:
1. Keep modules separated
2. Follow TypeScript strict mode
3. Add proper error handling
4. Write meaningful commit messages
5. Test before pushing

## License

ISC

## Support

For issues or questions, create an issue in the repository.
