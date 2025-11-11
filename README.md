# Lifeline Network

This project has been restructured into separate frontend and backend folders for better organization and maintainability.

## Project Structure

```
├── frontend/          # Next.js React frontend
│   ├── src/
│   ├── package.json
│   └── README.md
├── backend/           # Express.js backend API
│   ├── api/
│   ├── config/
│   ├── utils/
│   ├── package.json
│   └── README.md
└── README.md         # This file
```

## Quick Start

### Backend Setup
```bash
cd backend
npm install
npm run dev
```
Backend runs on http://localhost:4000

### Frontend Setup
```bash
cd frontend
pnpm install
pnpm dev
```
Frontend runs on http://localhost:3000

## Architecture

- **Frontend**: Next.js React application with TypeScript
- **Backend**: Express.js REST API server with SQLite database
- **Database**: SQLite for development (can be upgraded to PostgreSQL/MySQL for production)

## Development

1. Start the backend server first
2. Start the frontend development server
3. Frontend will communicate with backend via HTTP API calls

For detailed setup instructions, see the README files in each folder.
