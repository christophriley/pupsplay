# PupsPlay 🐕

A Progressive Web App for scheduling dog playdates with local dog owners. Connect with other dog parents, discover nearby parks, and organize fun playdates for your pups!

## Features

- 🔐 User authentication and profiles
- 🐶 Dog profile management (multiple dogs per user)
- 🗺️ Interactive map with nearby parks
- 👥 Connect with local dog owners
- 📅 Schedule and manage playdates
- 📱 Progressive Web App (installable on mobile)
- 🌍 Geolocation-based search

## Tech Stack

### Frontend
- React 18 with TypeScript
- Vite (build tool)
- Tailwind CSS (styling)
- TanStack Query (server state)
- Zustand (client state)
- React Router (routing)
- Mapbox GL JS (maps)
- PWA support (Workbox)

### Backend
- Bun runtime
- Hono (web framework)
- PostgreSQL with PostGIS (geospatial)
- Drizzle ORM
- JWT authentication
- Zod validation

## Prerequisites

Before you begin, ensure you have the following installed:
- [Node.js](https://nodejs.org/) (v18 or higher)
- [Bun](https://bun.sh/) (v1.0 or higher)
- [Docker](https://www.docker.com/) (for PostgreSQL)
- [Git](https://git-scm.com/)

## Getting Started

### 1. Clone the repository

```bash
git clone <repository-url>
cd pupsplay
```

### 2. Start PostgreSQL with Docker

```bash
docker-compose up -d
```

This will start PostgreSQL with PostGIS extension on port 5432.

### 3. Set up environment variables

**Server:**
```bash
cd server
cp .env.example .env
```

Edit `server/.env` and update the following:
- `JWT_SECRET` - Generate a secure random string (min 32 chars)
- `JWT_REFRESH_SECRET` - Generate another secure random string (min 32 chars)
- `MAPBOX_TOKEN` - Your Mapbox access token (get one at https://www.mapbox.com/)

**Client:**
```bash
cd ../client
cp .env.example .env
```

Edit `client/.env` and add:
- `VITE_MAPBOX_TOKEN` - Same Mapbox token as server

### 4. Install dependencies

From the root directory:

```bash
npm install
npm run install:all
```

Or install manually:

```bash
# Server dependencies
cd server
bun install

# Client dependencies
cd ../client
npm install
```

### 5. Run database migrations

```bash
# From root directory
npm run db:migrate

# Or from server directory
cd server
bun run db:migrate
```

### 6. (Optional) Seed the database

```bash
npm run db:seed
```

### 7. Start the development servers

From the root directory:

```bash
npm run dev
```

This will start:
- Backend server: http://localhost:3000
- Frontend app: http://localhost:5173

You can also run them separately:
```bash
npm run dev:server  # Backend only
npm run dev:client  # Frontend only
```

## Project Structure

```
pupsplay/
├── client/              # React PWA frontend
│   ├── public/         # Static assets
│   ├── src/
│   │   ├── components/ # React components
│   │   ├── pages/      # Page components
│   │   ├── hooks/      # Custom hooks
│   │   ├── store/      # Zustand stores
│   │   ├── api/        # API client
│   │   ├── types/      # TypeScript types
│   │   └── utils/      # Utility functions
│   └── package.json
│
├── server/              # Bun + Hono backend
│   ├── src/
│   │   ├── config/     # Configuration
│   │   ├── db/         # Database schemas & migrations
│   │   ├── middleware/ # Express middleware
│   │   ├── routes/     # API routes
│   │   ├── controllers/# Route controllers
│   │   ├── services/   # Business logic
│   │   └── utils/      # Utility functions
│   └── package.json
│
├── docker-compose.yml   # PostgreSQL setup
└── package.json        # Root package.json
```

## Available Scripts

### Root Directory

- `npm run dev` - Start both client and server in development mode
- `npm run dev:server` - Start server only
- `npm run dev:client` - Start client only
- `npm run build` - Build both client and server for production
- `npm run install:all` - Install all dependencies
- `npm run db:migrate` - Run database migrations
- `npm run db:generate` - Generate new migration
- `npm run db:studio` - Open Drizzle Studio (database GUI)
- `npm run db:seed` - Seed database with sample data

### Server Directory

- `bun run dev` - Start server in development mode with hot reload
- `bun run build` - Build for production
- `bun run start` - Start production server
- `bun run db:generate` - Generate database migration
- `bun run db:migrate` - Run migrations
- `bun run db:studio` - Open Drizzle Studio
- `bun run db:seed` - Seed database

### Client Directory

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Database Management

### View database with Drizzle Studio

```bash
npm run db:studio
```

This opens a web interface at http://localhost:4983 to browse and edit your database.

### Create a new migration

After modifying schema files in `server/src/db/schema/`:

```bash
npm run db:generate
npm run db:migrate
```

### Reset database

```bash
docker-compose down -v  # Remove volumes
docker-compose up -d    # Restart PostgreSQL
npm run db:migrate      # Re-run migrations
```

## API Endpoints

Once the server is running, visit:
- Health check: http://localhost:3000/health
- API documentation: (To be added in later phases)

## Development Phases

This project is being built in phases:

- ✅ **Phase 1**: Project Setup (Current)
- 🔜 **Phase 2**: Database Schema & Auth Backend
- 🔜 **Phase 3**: Auth Frontend
- 🔜 **Phase 4**: User Profiles
- 🔜 **Phase 5**: Dog Profiles
- 🔜 **Phase 6**: Parks & Geolocation
- 🔜 **Phase 7**: User Connections
- 🔜 **Phase 8**: Playdate Scheduling
- 🔜 **Phase 9**: PWA Features
- 🔜 **Phase 10**: Polish & Testing

## Troubleshooting

### PostgreSQL connection issues

1. Check if Docker container is running:
   ```bash
   docker ps
   ```

2. Check container logs:
   ```bash
   docker logs pupsplay_postgres
   ```

3. Restart container:
   ```bash
   docker-compose restart
   ```

### Port already in use

If port 3000 or 5173 is already in use, you can change them:
- Server: Update `PORT` in `server/.env`
- Client: Update `port` in `client/vite.config.ts`

### Bun not found

Install Bun:
```bash
curl -fsSL https://bun.sh/install | bash
```

## Environment Variables

### Server (.env)

| Variable | Description | Required |
|----------|-------------|----------|
| PORT | Server port | No (default: 3000) |
| NODE_ENV | Environment | No (default: development) |
| DATABASE_URL | PostgreSQL connection string | Yes |
| JWT_SECRET | JWT signing secret | Yes |
| JWT_REFRESH_SECRET | Refresh token secret | Yes |
| JWT_EXPIRES_IN | Access token expiry | No (default: 15m) |
| JWT_REFRESH_EXPIRES_IN | Refresh token expiry | No (default: 7d) |
| MAPBOX_TOKEN | Mapbox API token | Yes |

### Client (.env)

| Variable | Description | Required |
|----------|-------------|----------|
| VITE_API_URL | Backend API URL | No (default: http://localhost:3000) |
| VITE_MAPBOX_TOKEN | Mapbox API token | Yes |

## Contributing

(To be added)

## License

(To be added)

## Support

For issues and questions, please open an issue on GitHub.

---

Made with ❤️ for dog lovers everywhere 🐕
