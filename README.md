# Client & Vendor Management

## Quick Start

1. Start Database:
   docker-compose up -d

2. Backend (Terminal 1):
   cd backend
   npm install
   npx prisma generate
   npx prisma migrate dev --name init
   npm run db:seed
   npm run start:dev

3. Frontend (Terminal 2):
   cd frontend
   npm install
   npm run dev

4. Open: http://localhost:3000

## Success!
You should see 5 pre-loaded entities in a beautiful dashboard!
