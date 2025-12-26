# BookNest - Quick Start Guide (No PostgreSQL/Docker Required)

## Option A: SQLite (Fastest for Testing - No Setup Required)

### 1. Switch Backend to SQLite
```bash
cd backend
```

**Edit `prisma/schema.prisma`** - Change datasource from PostgreSQL to SQLite:
```prisma
datasource db {
  provider = "sqlite"
  url      = env("DATABASE_URL")
}
```

**Edit `backend/.env`**:
```
DATABASE_URL="file:./dev.db"
PORT=4000
```

### 2. Setup & Run Backend
```bash
cd backend

# Install if not done
npm install

# Generate Prisma Client
npm run db:generate

# Run migrations (creates dev.db automatically)
npm run db:migrate

# Seed sample books and users
npm run db:seed

# Start backend
npm run dev
```

Backend runs on: `http://localhost:4000`

### 3. Setup & Run Frontend
```bash
# From project root
npm install

# Start dev server
npm run dev
```

Frontend runs on: `http://localhost:5173`

---

## Option B: PostgreSQL (Recommended for Production)

### Prerequisites
- **Windows**: Install [PostgreSQL](https://www.postgresql.org/download/windows/)
- **macOS**: `brew install postgresql@15`
- **Linux**: `apt-get install postgresql postgresql-contrib`

### 1. Start PostgreSQL Service
**Windows (after installation)**:
```powershell
# PostgreSQL usually starts automatically as a Windows Service
# Check in Services app (services.msc) for "PostgreSQL"
# Or start manually:
$pgPath = "C:\Program Files\PostgreSQL\15\bin\pg_ctl.exe"
& $pgPath -D "C:\Program Files\PostgreSQL\15\data" start
```

**macOS/Linux**:
```bash
brew services start postgresql
# or
sudo systemctl start postgresql
```

### 2. Create Database
```bash
psql -U postgres -h localhost -c "CREATE DATABASE booknest;"
```

### 3. Update Backend Config
**`backend/.env`**:
```
DATABASE_URL="postgresql://postgres:PASSWORD@localhost:5432/booknest?schema=public"
PORT=4000
```
*(Replace PASSWORD with your PostgreSQL password)*

### 4. Setup & Run
```bash
cd backend
npm install
npm run db:generate
npm run db:migrate
npm run db:seed
npm run dev
```

---

## Option C: Docker (Easiest if Docker Desktop is installed)

### Prerequisites
- Install [Docker Desktop](https://www.docker.com/products/docker-desktop)

### 1. Start PostgreSQL in Docker
```bash
# From project root
docker-compose up -d
```

### 2. Run Backend
```bash
cd backend
npm install
npm run db:generate
npm run db:migrate
npm run db:seed
npm run dev
```

---

## Quick Reference - Commands

### Backend (from `backend/` folder)
```bash
npm install          # Install dependencies
npm run db:generate  # Generate Prisma Client
npm run db:migrate   # Run database migrations
npm run db:seed      # Seed sample data
npm run dev          # Start dev server (hot-reload)
npm run build        # Build for production
npm run start        # Run production build
```

### Frontend (from project root)
```bash
npm install      # Install dependencies
npm run dev      # Start dev server
npm run build    # Build for production
npm run preview  # Preview production build
```

---

## Testing the Application

Once both backend and frontend are running:

1. **Open** `http://localhost:5173` in your browser
2. **Browse Books**: See all 12 seeded books with ratings and availability
3. **Search**: Filter by title, author, or genre
4. **Add to Cart**: Reserve up to 5 books with quantities
5. **Checkout**: Set pickup dates and durations
6. **Dashboard**: View reservations, borrowed books, wishlist
7. **Manage**: Pickup books, extend borrowing, cancel reservations

---

## Troubleshooting

### Backend won't start
- Check `npm install` completed without errors
- Ensure `DATABASE_URL` in `.env` is correct
- For SQLite: delete `dev.db` and run `npm run db:migrate` again
- For PostgreSQL: verify database exists with `psql -U postgres -c "\l"`

### Frontend can't reach backend
- Ensure backend is running on `http://localhost:4000`
- Check browser console (F12) for CORS or network errors
- Verify API call: `curl http://localhost:4000/health`

### Database migration errors
- For SQLite: `rm backend/dev.db backend/prisma/dev.db-journal` then retry
- For PostgreSQL: `npm run db:migrate reset` (⚠️ WARNING: Deletes all data)

### Port conflicts
- Backend default: 4000 (change `PORT` in `.env`)
- Frontend default: 5173 (shown in terminal)

---

## Recommended: SQLite + Node for First Run

**Simplest path to get running NOW:**

```bash
# Terminal 1 - Backend
cd backend
npm install
npm run db:generate
npm run db:migrate
npm run db:seed
npm run dev

# Terminal 2 - Frontend (wait for backend to start)
npm install
npm run dev
```

This requires **zero database server setup** and works on any machine.

---

For production or advanced setups, see SETUP.md for detailed PostgreSQL configuration.
