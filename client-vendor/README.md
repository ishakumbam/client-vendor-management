# Secure & Intelligent Onboarding Hub

A full-stack web application for automating and securing client/vendor onboarding with AI-driven workflows, document verification, and risk scoring.

## 🚀 Tech Stack

### Frontend
- React 18 + TypeScript
- Tailwind CSS
- ShadCN UI
- Framer Motion
- Recharts

### Backend
- Node.js + Express
- TypeScript
- Prisma ORM
- PostgreSQL
- JWT Authentication
- RBAC Authorization

## 📁 Project Structure

```
.
├── frontend/          # React frontend application
├── backend/           # Express backend API
├── docker-compose.yml # Docker orchestration
└── README.md
```

## 🛠️ Setup

### Prerequisites
- Node.js >= 18.0.0
- Docker & Docker Compose
- PostgreSQL (or use Docker)

### Installation

1. Install dependencies:
```bash
npm run install:all
```

2. Set up environment variables:
```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

3. Start PostgreSQL with Docker:
```bash
docker-compose up -d postgres
```

4. Run database migrations:
```bash
cd backend
npx prisma migrate dev
npx prisma db seed
```

5. Start development servers:
```bash
npm run dev
```

Frontend: http://localhost:3000
Backend API: http://localhost:5000

## 🔐 Default Credentials

- Admin: admin@example.com / admin123
- User: user@example.com / user123

## 📝 Features

- ✅ Authentication & Authorization (JWT + RBAC)
- ✅ Onboarding Dashboard with Progress Tracking
- ✅ Document Upload & OCR Preview
- ✅ AI Assistant Chat
- ✅ Workflow Automation
- ✅ Analytics Dashboard
- ✅ Admin Panel
- ✅ Audit Logs & Notifications

## 🐳 Docker

Build and run with Docker:
```bash
docker-compose up --build
```

## 📄 License

MIT

