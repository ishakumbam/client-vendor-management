# Registration Fix Applied

## Issues Fixed

1. **Port Conflict**: Changed backend port from 5000 to 5001 (5000 was used by AirPlay)
2. **Prisma Connection Issue**: Created a fallback database utility that uses raw SQL via `pg` library
3. **Frontend Proxy**: Updated to point to port 5001

## Current Status

- ✅ Backend is running on port 5001
- ✅ Frontend proxy updated to port 5001
- ⚠️ Database connection from host machine has issues (local PostgreSQL interfering)

## Quick Fix Options

### Option 1: Use Docker Network (Recommended)
Run the backend inside Docker so it can connect directly:

```bash
cd backend
docker-compose up backend
```

### Option 2: Stop Local PostgreSQL
If you have a local PostgreSQL running, stop it:

```bash
# Check if running
brew services list | grep postgresql

# Stop if running
brew services stop postgresql
```

### Option 3: Use Different Port for Docker PostgreSQL
Update docker-compose.yml to use a different port like 5433, then update DATABASE_URL.

## Test Registration

Try registering again at http://localhost:3000/register

If it still fails, check the backend logs for the specific error message.

