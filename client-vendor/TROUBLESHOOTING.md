# Troubleshooting Guide

## Prisma Connection Issues

If you're experiencing the error: `User 'onboarding_user' was denied access on the database 'onboarding_db.public'`, this is a known issue with Prisma 5.22.0 and certain PostgreSQL configurations.

### Workaround: Manual Database Setup

The database tables have been created successfully. You can:

1. **Use the raw SQL seed script** (recommended):
   ```bash
   cd backend
   node seed-raw.js
   ```

2. **Or seed manually via Docker**:
   ```bash
   docker exec -i onboarding-postgres psql -U onboarding_user -d onboarding_db < backend/seed-manual.sql
   ```

### Alternative: Update Prisma

You can try updating to Prisma 6.x (major version update):
```bash
cd backend
npm i --save-dev prisma@latest
npm i @prisma/client@latest
npx prisma generate
```

### Verify Database Connection

Test the connection:
```bash
docker exec onboarding-postgres psql -U onboarding_user -d onboarding_db -c "SELECT COUNT(*) FROM users;"
```

### Database is Ready

The database schema is fully set up with all tables. The issue is only with Prisma Client's connection validation. The application should work once seeded.

## Container Issues

If you get "container name already in use":
```bash
docker stop onboarding-postgres
docker rm onboarding-postgres
docker-compose up -d postgres
```

## Environment Variables

Make sure `backend/.env` exists with:
```
DATABASE_URL="postgresql://onboarding_user:onboarding_pass@localhost:5432/onboarding_db"
JWT_SECRET="your-super-secret-jwt-key-change-in-production"
PORT=5000
```

