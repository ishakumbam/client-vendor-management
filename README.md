# Client Vendor Management Hub

A secure, intelligent, and automated onboarding platform for clients and vendors, powered by AI/ML-driven workflows, document verification, and risk scoring.

Project Overview

Onboarding clients and vendors can be tedious and error-prone. This platform automates the entire lifecycle: from registration to document verification, workflow approvals, and risk assessment.

Judges and users can see the onboarding process in action, with AI placeholders for OCR, risk scoring, and a smart chat assistant.

Key Features

Automated Onboarding: Track and approve client/vendor onboarding steps automatically.

Document Upload: Drag-and-drop files with previews; placeholder AI OCR scans.

AI-Powered Risk Scoring: Mock AI assigns risk scores to vendors for compliance checks.

Workflow Management: Assign, approve, and reject tasks easily.

Analytics Dashboard: Visualize onboarding progress and performance metrics.

Admin Console: Manage users, vendors, roles, and permissions.

Audit Logging: Track all actions for compliance and security.

Tech Stack

Frontend: React, TypeScript, Tailwind CSS, Framer Motion
Backend: Node.js, Express, TypeScript, Prisma, PostgreSQL
AI/ML: Placeholder endpoints for OCR, risk scoring, and chatbot
Deployment: Docker & Docker-Compose

Folder Structure
frontend/
  src/components
  src/pages
  src/hooks
backend/
  src/modules (auth, workflow, documents, risk, notifications, audit)
  src/routes
  src/services
prisma/schema.prisma
docker/Dockerfile
docker/docker-compose.yml


Empty folders include .gitkeep to maintain structure.

⚡ How to Run Locally
1. Clone the repo
git clone https://github.com/ishakumbam/client-vendor-management.git
cd client-vendor-management

2. Frontend
cd frontend
npm install
npm run dev


Open http://localhost:5173 in your browser.

3. Backend
cd ../backend
npm install
npx prisma migrate dev
npm run dev


API runs at http://localhost:3000.

4. Optional: Docker
docker-compose up --build


This will start the full stack with PostgreSQL.

Hackathon Highlights

AI & Automation: Makes onboarding faster, smarter, and safer.

Modern UI: Cyan-accented, shadowed, responsive, and interactive.

Scalable: Modular architecture ready for future features.

Hackathon-ready demo: You can show dashboards, workflows, AI chat, and document verification in one flow.

Contributing

Fork the repo

Create a feature branch

Submit a pull request

License

MIT License
