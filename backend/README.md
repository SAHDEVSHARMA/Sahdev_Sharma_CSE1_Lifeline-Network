# Lifeline Network Backend

Express.js backend server for the Lifeline Network emergency medical application.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

The server will run on port 4000 by default.

## API Endpoints

### Emergency Endpoints
- `POST /api/emergency/create` - Create emergency request
- `POST /api/emergency/nearby-hospitals` - Get nearby hospitals
- `POST /api/emergency/accept` - Accept emergency request

### Driver Endpoints
- `POST /api/driver/update-location` - Update driver location
- `POST /api/driver/update-availability` - Update driver availability
- `GET /api/driver/emergency-requests/:driverId` - Get emergency requests for driver

### Hospital Endpoints
- `POST /api/hospital/update-services` - Update hospital services
- `POST /api/hospital/incoming-patients` - Get incoming patients

### Notification Endpoints
- `POST /api/notifications/get` - Get notifications
- `POST /api/notifications/mark-read` - Mark notification as read

## Database

Uses SQLite database with the following tables:
- emergency_requests
- drivers
- hospitals
- notifications

Database is automatically initialized on server start.
