# 📝 Todo App - Full-Stack TypeScript

> Modern todo list application with Bun backend and Expo (React Native) frontend for Web, Android, and iOS.

## ✨ Features

- ✅ **CRUD Operations** - Create, Read, Update, Delete todos
- ✏️ **Inline Edit** - Edit todos directly in the list
- 🎯 **Smart Filters** - Filter by All, Active, or Completed
- 🗑️ **Delete Confirmation** - Confirm before deleting with beautiful modal
- 📱 **Cross-platform** - Works on Web, Android, and iOS
- 🎨 **Modern UI** - Clean design with React Native StyleSheet
- 🎭 **Smooth Animations** - Toast notifications and loading states
- ⚡ **Fast & Responsive** - Optimized performance with Bun runtime
- 💀 **Skeleton Loading** - Beautiful loading placeholders
- 🔔 **Toast Notifications** - Success/error feedback for all actions
- 🔒 **Type-safe** - Full TypeScript support across stack
- 🌐 **RESTful API** - Clean API architecture
- 🐳 **Docker Support** - Containerized backend with PostgreSQL

## 🚀 Quick Start

### Prerequisites
- [Bun](https://bun.sh/) v1.0+
- [PostgreSQL](https://www.postgresql.org/) v14+
- [Docker](https://www.docker.com/) (optional, for containerized deployment)

### Option 1: Docker Deployment (Recommended)

```bash
# 1. Clone repository
git clone https://github.com/mhakimsaputra17/todolist-bun.git
cd todolist-bun

# 2. Setup environment
cd backend
cp .env.example .env
# Edit .env with your configuration

# 3. Start backend with Docker
docker-compose up -d

# Backend will be available at http://localhost:3000
```

### Option 2: Local Development

```bash
# 1. Clone repository
git clone https://github.com/mhakimsaputra17/todolist-bun.git
cd todolist-bun

# 2. Setup Backend
cd backend
bun install
cp .env.example .env
# Edit .env with your database credentials

# 3. Create database
psql -U postgres
CREATE DATABASE todo_app;
\q

# 4. Run migrations
bun run migrate:up

# 5. Start backend
bun run dev

# 6. Setup Frontend (new terminal)
cd ../frontend
bun install

# 7. Configure API endpoint
# Edit frontend/config/api.ts with your backend URL

# 8. Start frontend
bun run start  # Opens Expo DevTools
# Then press 'w' for web, 'a' for Android, or 'i' for iOS
```

## 🛠 Tech Stack

**Backend:**
- Bun v1.3+ (JavaScript runtime)
- Express.js + TypeScript
- PostgreSQL (Native driver, no ORM)
- Docker & Docker Compose

**Frontend:**
- Expo SDK 54
- React Native 0.82 + TypeScript
- Expo Router v6 (File-based routing)
- React Native StyleSheet (Native styling)
- Custom UI Components (Button, Card, Input, Modal, Toast, Skeleton)
- Reanimated v4 for smooth animations
- Lucide React Native for icons
- Platform: Web, Android, iOS

## 📁 Project Structure

```
todolist-bun/
├── backend/              # Bun + Express.js API
│   ├── src/
│   │   ├── config/      # Database configuration
│   │   ├── controllers/ # Request handlers
│   │   ├── models/      # Database queries
│   │   ├── routes/      # API routes
│   │   ├── migrations/  # SQL migrations
│   │   └── types/       # TypeScript types
│   ├── Dockerfile       # Multi-stage build
│   ├── docker-compose.yml
│   └── .env.example
└── frontend/            # Expo + React Native app
    ├── app/            # Expo Router pages
    │   ├── _layout.tsx # Root layout
    │   └── index.tsx   # Main todo screen
    ├── components/     # UI components
    │   └── ui/        # Reusable UI primitives
    ├── config/        # App configuration
    ├── services/      # API services
    └── types/         # TypeScript types
```

## 🔌 API Endpoints

- `GET /api/todos` - Get all todos
- `GET /api/todos/:id` - Get specific todo
- `POST /api/todos` - Create new todo
- `PUT /api/todos/:id` - Update todo
- `DELETE /api/todos/:id` - Delete todo
- `PATCH /api/todos/:id/toggle` - Toggle completion

## 💻 Development Commands

**Backend:**
```bash
cd backend

# Development
bun run dev          # Start dev server with hot reload

# Production
bun run build        # Build TypeScript to dist/
bun run start        # Run production build

# Database Migrations
bun run migrate:up   # Apply migrations
bun run migrate:down # Rollback last migration
bun run migrate:status # Check migration status

# Docker
docker-compose up -d       # Start containers
docker-compose down        # Stop containers
docker-compose logs -f     # View logs
docker-compose exec backend bun run migrate:up  # Run migrations in container
```

**Frontend:**
```bash
cd frontend

# Development
bun run start        # Start Expo DevTools
bun run web         # Launch in web browser
bun run android     # Launch on Android emulator
bun run ios         # Launch on iOS simulator

# Linting
bun run lint        # Run ESLint
```

## 🔧 Environment Variables

**Backend** (`backend/.env`):
```env
# Server
PORT=3000
NODE_ENV=development

# Database
DB_HOST=localhost
DB_PORT=5432
DB_NAME=todo_app
DB_USER=postgres
DB_PASSWORD=your_password

# CORS
CORS_ORIGIN=http://localhost:8081

# For Docker deployment, use:
# DB_HOST=postgres
```

**Frontend** (`frontend/config/api.ts`):
```typescript
// For local development
const API_URL = 'http://localhost:3000';

// For Android emulator
// const API_URL = 'http://10.0.2.2:3000';

// For physical device (use your machine's IP)
// const API_URL = 'http://192.168.x.x:3000';
```

## 🐛 Troubleshooting

**Backend cannot connect to database:**
- Ensure PostgreSQL is running: `pg_isready -U postgres`
- Verify credentials in `.env`
- Make sure database `todo_app` exists
- Check PostgreSQL logs for connection errors

**Frontend cannot connect to backend:**
- Verify backend is running on port 3000
- Check firewall settings
- For Android emulator: use `http://10.0.2.2:3000`
- For physical device: use your machine's local IP (not localhost)
- Update `frontend/config/api.ts` with correct URL

**Port 3000 already in use:**
```powershell
# Windows PowerShell
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

**Expo/React Native errors:**
- Clear cache: `cd frontend && bun expo start -c`
- Reinstall dependencies: `rm -rf node_modules && bun install`
- Check Expo compatibility: `npx expo-doctor`

**TypeScript errors:**
- Restart TypeScript server in VS Code: `Ctrl+Shift+P` → "TypeScript: Restart TS Server"
- Ensure all dependencies installed: `bun install`

**Docker issues:**
- Remove containers and volumes: `docker-compose down -v`
- Rebuild images: `docker-compose up --build`
- Check logs: `docker-compose logs backend postgres`

## 📝 License

MIT

---

Built with ❤️ using Bun, Express, Expo, React Native, and PostgreSQL
