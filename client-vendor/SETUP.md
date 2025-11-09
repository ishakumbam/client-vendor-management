# Setup Guide

## Quick Start

### 1. Install Dependencies

```bash
# Install root dependencies
npm install

# Install frontend dependencies
cd frontend && npm install && cd ..

# Install backend dependencies
cd backend && npm install && cd ..
```

### 2. Environment Setup

#### Backend
Create `backend/.env` file:
```env
DATABASE_URL="postgresql://onboarding_user:onboarding_pass@localhost:5432/onboarding_db?schema=public"
JWT_SECRET="your-super-secret-jwt-key-change-in-production"
JWT_EXPIRES_IN="7d"
PORT=5000
NODE_ENV=development
CORS_ORIGIN="http://localhost:3000"
MAX_FILE_SIZE=10485760
UPLOAD_DIR="./uploads"
```

#### Frontend
Create `frontend/.env` file:
```env
VITE_API_URL=http://localhost:5000/api
```

### 3. Database Setup

#### Option A: Using Docker (Recommended)
```bash
# Start PostgreSQL
docker-compose up -d postgres

# Run migrations
cd backend
npx prisma migrate dev --name init

# Seed database
npx prisma db seed
```

#### Option B: Local PostgreSQL
1. Create a PostgreSQL database
2. Update `DATABASE_URL` in `backend/.env`
3. Run migrations and seed:
```bash
cd backend
npx prisma migrate dev --name init
npx prisma db seed
```

### 4. Start Development Servers

#### Option A: Run Both Together
```bash
npm run dev
```

#### Option B: Run Separately
```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev
```

### 5. Access the Application

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- Prisma Studio: `cd backend && npx prisma studio`

## Default Login Credentials

- **Admin**: admin@example.com / admin123
- **Manager**: manager@example.com / manager123
- **User**: user@example.com / user123

## Docker Setup

To run everything with Docker:

```bash
# Build and start all services
docker-compose up --build

# Or run in detached mode
docker-compose up -d --build
```

## Project Structure

```
.
├── frontend/          # React + TypeScript frontend
│   ├── src/
│   │   ├── components/   # Reusable components
│   │   ├── pages/        # Page components
│   │   ├── contexts/     # React contexts
│   │   └── lib/          # Utilities and API client
│   └── package.json
├── backend/           # Express + TypeScript backend
│   ├── src/
│   │   ├── routes/       # API routes
│   │   ├── middleware/   # Auth & other middleware
│   │   └── utils/        # Utility functions
│   ├── prisma/
│   │   ├── schema.prisma # Database schema
│   │   └── seed.ts       # Seed data
│   └── package.json
└── docker-compose.yml # Docker orchestration
```

## Features Implemented

✅ Authentication & Authorization (JWT + RBAC)
✅ User Registration & Login
✅ Onboarding Dashboard with Progress Tracking
✅ Document Upload with OCR Placeholder
✅ AI Assistant Chat Window (Placeholder)
✅ Workflow Automation (Tasks, Approvals)
✅ Analytics Dashboard with Charts
✅ Admin Panel (User Management)
✅ Audit Logs
✅ Notifications System

## Next Steps

1. **Integrate Real OCR Service**: Replace placeholder OCR with services like Tesseract.js, Google Cloud Vision, or AWS Textract
2. **Connect AI Chat**: Integrate with OpenAI, Anthropic, or similar AI service
3. **Add MFA**: Implement multi-factor authentication
4. **Enhance Workflow Automation**: Add more sophisticated workflow rules
5. **Add Email Notifications**: Integrate email service for notifications
6. **Add File Storage**: Use S3 or similar for production file storage
7. **Add Testing**: Write unit and integration tests
8. **Add CI/CD**: Set up continuous integration/deployment

## Troubleshooting

### Database Connection Issues
- Ensure PostgreSQL is running
- Check `DATABASE_URL` in `backend/.env`
- Verify database credentials

### Port Already in Use
- Change `PORT` in `backend/.env` or `vite.config.ts`
- Kill processes using ports 3000 or 5000

### Prisma Issues
- Run `npx prisma generate` in backend directory
- Ensure migrations are up to date: `npx prisma migrate dev`

### CORS Errors
- Verify `CORS_ORIGIN` in `backend/.env` matches frontend URL
- Check that backend is running on correct port

