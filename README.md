# 📝 Todo App - Simple Todo List

> Aplikasi todo list sederhana dengan backend Express.js dan frontend React Native untuk Web, Android, dan iOS.

## ✨ Features

- ✅ **CRUD Operations** - Create, Read, Update, Delete todos
- ✏️ **Inline Edit** - Edit todos directly in the list
- 🎯 **Smart Filters** - Filter by All, Active, or Completed
- �️ **Delete Confirmation** - Confirm before deleting with beautiful modal
- �📱 **Cross-platform** - Works on Web, Android, and iOS
- 🎨 **Modern UI** - Clean design with Tailwind CSS v4
- 🎭 **Smooth Animations** - Toast notifications and loading states
- ⚡ **Fast & Responsive** - Optimized performance
- 💀 **Skeleton Loading** - Beautiful loading placeholders
- 🔔 **Toast Notifications** - Success/error feedback for all actions
- 🔒 **Type-safe** - Full TypeScript support
- 🌐 **RESTful API** - Clean API architecture

## 🚀 Quick Start

### Prerequisites
- [Bun](https://bun.sh/)
- [PostgreSQL](https://www.postgresql.org/) v14+
- [Node.js](https://nodejs.org/) v18+ (untuk Expo)

### Installation

```bash
# 1. Clone repository
git clone <repository-url>
cd todo-simple

# 2. Setup Backend
cd backend
bun install
cp .env.example .env
# Edit .env dengan kredensial database Anda

# 3. Create database
psql -U postgres
CREATE DATABASE todo_app;
\q

# 4. Run migrations
bun run migrate:up

# 5. Start backend
bun run dev

# 6. Setup Frontend (terminal baru)
cd ../frontend
bun install

# 7. Start frontend
bun run web  # atau android/ios
```

## 🛠 Tech Stack

**Backend:**
- Bun + Express.js + TypeScript
- PostgreSQL (Native, tanpa ORM)

**Frontend:**
- React Native + Expo Router + TypeScript
- Tailwind CSS v4 (NativeWind)
- Custom UI Components (Button, Card, Input, Modal, Toast, Skeleton)
- Reanimated for smooth animations
- Platform: Web, Android, iOS

## 📁 Structure

```
todo-simple/
├── backend/              # Express.js API
│   ├── src/
│   │   ├── config/      # Database config
│   │   ├── controllers/ # Request handlers
│   │   ├── models/      # Database queries
│   │   ├── routes/      # API routes
│   │   └── types/       # TypeScript types
│   └── .env.example
└── frontend/            # React Native app
    ├── app/            # Expo Router pages
    ├── services/       # API services
    └── types/          # TypeScript types
```

## 🔌 API Endpoints

- `GET /api/todos` - Get all todos
- `GET /api/todos/:id` - Get specific todo
- `POST /api/todos` - Create new todo
- `PUT /api/todos/:id` - Update todo
- `DELETE /api/todos/:id` - Delete todo
- `PATCH /api/todos/:id/toggle` - Toggle completion

## 💻 Development

**Backend:**
```bash
cd backend
bun run dev          # Development mode
bun run build        # Build production
bun run start        # Run production
bun run migrate:up   # Run migrations
bun run migrate:down # Rollback migration
bun run migrate:status # Migration status
```

**Frontend:**
```bash
cd frontend
bun run web         # Web browser
bun run android     # Android emulator
bun run ios         # iOS simulator
```

## 🔧 Environment Variables

Edit `backend/.env`:
```env
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=todo_app
DB_USER=postgres
DB_PASSWORD=your_password
CORS_ORIGIN=http://localhost:8081
```

## 🐛 Troubleshooting

**Backend tidak connect ke database:**
- Pastikan PostgreSQL running
- Cek kredensial di `.env`
- Pastikan database `todo_app` sudah dibuat

**Frontend tidak connect ke backend:**
- Pastikan backend running di port 3000
- Check firewall settings
- Untuk Android: gunakan IP lokal, bukan localhost

**Port 3000 sudah digunakan:**
```powershell
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

## 📝 License

MIT

---

Built with ❤️ using Bun, Express, React Native, and PostgreSQL
