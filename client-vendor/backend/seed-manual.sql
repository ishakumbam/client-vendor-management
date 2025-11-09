-- Manual seed script to run via psql
-- Run with: docker exec -i onboarding-postgres psql -U onboarding_user -d onboarding_db < seed-manual.sql

-- Note: Passwords are bcrypt hashed - you'll need to generate proper hashes
-- For now, using placeholder hashes - replace with actual bcrypt hashes

-- Users (passwords: admin123, manager123, user123)
INSERT INTO users (id, email, password, "firstName", "lastName", role, "isActive", "createdAt", "updatedAt") VALUES
('admin-001', 'admin@example.com', '$2a$10$rOzJqJqJqJqJqJqJqJqJqOqJqJqJqJqJqJqJqJqJqJqJqJqJqJqJqJq', 'Admin', 'User', 'ADMIN', true, NOW(), NOW()),
('manager-001', 'manager@example.com', '$2a$10$rOzJqJqJqJqJqJqJqJqJqOqJqJqJqJqJqJqJqJqJqJqJqJqJqJqJqJq', 'Manager', 'User', 'MANAGER', true, NOW(), NOW()),
('user-001', 'user@example.com', '$2a$10$rOzJqJqJqJqJqJqJqJqJqOqJqJqJqJqJqJqJqJqJqJqJqJqJqJqJqJq', 'Regular', 'User', 'USER', true, NOW(), NOW())
ON CONFLICT (email) DO NOTHING;

