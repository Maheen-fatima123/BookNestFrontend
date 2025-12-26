# BookNest Full-Stack Setup & Run Guide

## Prerequisites
- **Node.js 18+** and npm
- **PostgreSQL 12+** (running locally or accessible remotely)

## Database Setup

### Option 1: Using Local PostgreSQL
1. **Start PostgreSQL** (if not already running):
   - **Windows (with PostgreSQL installed)**:
     ```powershell
     # PostgreSQL typically starts as a service, check Services app or:
     # If using WSL2 or a service:
     pg_ctl -D "C:\Program Files\PostgreSQL\<version>\data" start
     ```
   - **macOS/Linux**:
     ```bash
     brew services start postgresql
     # or
     sudo systemctl start postgresql
     ```

2. **Create the database**:
   ```bash
   psql -U postgres -h localhost -c "CREATE DATABASE booknest;"
   ```

3. **Verify connection**:
   ```bash
   psql -U postgres -h localhost -d booknest -c "SELECT 1;"
   ```

### Option 2: Using Docker
```bash
docker run --name booknest-db -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=booknest -p 5432:5432 -d postgres:15
```

## Backend Setup

1. **Install dependencies**:
   ```bash
   cd backend
   npm install
   ```

2. **Generate Prisma Client**:
   ```bash
   npm run db:generate
   ```

3. **Run migrations**:
   ```bash
   npm run db:migrate
   ```

4. **Seed the database**:
   ```bash
   npm run db:seed
   ```

5. **Start the backend** (dev mode with hot-reload):
   ```bash
   npm run dev
   ```
   - API will be available at `http://localhost:4000`
   - Check health: `curl http://localhost:4000/health`
   - List books: `curl http://localhost:4000/books`

## Frontend Setup

1. **Install dependencies** (from project root):
   ```bash
   npm install
   ```

2. **Create `.env.local`** (in project root):
   ```
   VITE_API_URL=http://localhost:4000
   ```

3. **Start the frontend dev server**:
   ```bash
   npm run dev
   ```
   - Frontend will be available at `http://localhost:5173`
   - Opens automatically in your browser

## Testing the Integration

1. **Books Page**: Browse all 12 seeded books with descriptions, ratings, and availability
2. **Search**: Filter by title, author, or genre (case-insensitive backend search)
3. **Add to Cart**: Reserve books with quantity control (max 5 per session)
4. **Checkout**: Set pickup dates and durations (7/14/21 days), enter user info
5. **Dashboard**: View current reservations, pending pickups, wishlist, and history
6. **Pickup Simulation**: Mark reservations as picked up to track borrowed books
7. **Extend**: Add 7 more days to borrowed books (limited to once per book)
8. **Wishlist**: Add/remove books from your wishlist (persisted in database)

## API Endpoints

### Books
- `GET /books` - List all books (supports `?search=<term>` query)
- `GET /books/:id` - Get single book with reviews

### Reservations
- `GET /reservations/user/:userId` - User's reservations
- `POST /reservations` - Create reservation with items
- `PUT /reservations/:id/pickup` - Mark as picked up
- `PATCH /reservations/:id/extend/:bookId` - Extend borrowing by 7 days
- `DELETE /reservations/:id` - Cancel pending reservation

### Wishlist
- `GET /wishlist/:userId` - User's wishlist
- `POST /wishlist` - Add to wishlist
- `DELETE /wishlist/:userId/:bookId` - Remove from wishlist

### Reviews
- `GET /reviews/book/:bookId` - Get reviews for a book
- `POST /reviews` - Create review (rating 1-5, comment required)

### Users
- `GET /users/demo` - Get or create demo user

## Troubleshooting

### Database Connection Error
- Ensure PostgreSQL is running: `psql -U postgres -h localhost`
- Verify `DATABASE_URL` in `backend/.env` matches your setup
- Check firewall/network access if using remote database

### Migrations Failed
- Clear and restart: `npm run db:migrate reset` (⚠️ deletes all data)
- Check PostgreSQL logs for specific errors
- Ensure user has CREATE TABLE permissions

### Frontend Can't Reach Backend
- Verify backend is running on port 4000
- Check `VITE_API_URL` in `.env.local`
- Browser console should show API calls in Network tab

### Book Images Not Loading
- Remote images from `picsum.photos` with seeded IDs
- Check internet connection or use local image URLs if needed

## Environment Variables

### Backend `.env`
```
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/booknest?schema=public"
PORT=4000
NODE_ENV=development
```

### Frontend `.env.local` (optional, defaults to localhost:4000)
```
VITE_API_URL=http://localhost:4000
```

## Production Deployment

### Backend
```bash
npm run build
npm run start
```

### Frontend
```bash
npm run build
# Serve dist/ folder with a static host (Vercel, Netlify, etc.)
```

---

**Need Help?** Check browser console (F12) for frontend errors and backend logs for API issues.
