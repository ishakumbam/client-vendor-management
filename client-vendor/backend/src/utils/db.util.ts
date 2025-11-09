import { Pool } from 'pg';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
// Get connection from environment or use defaults
const getDbConfig = () => {
  const dbUrl = process.env.DATABASE_URL;
  if (dbUrl) {
    // Parse DATABASE_URL: postgresql://user:pass@host:port/db
    const match = dbUrl.match(/postgresql:\/\/([^:]+):([^@]+)@([^:]+):(\d+)\/(.+)/);
    if (match) {
      return {
        host: match[3],
        port: parseInt(match[4]),
        database: match[5].split('?')[0], // Remove query params
        user: match[1],
        password: match[2],
      };
    }
  }
  // Try 127.0.0.1 first (Docker port forward), fallback to localhost
  return {
    host: '127.0.0.1',
    port: 5432,
    database: 'onboarding_db',
    user: 'onboarding_user',
    password: 'onboarding_pass',
  };
};

const pool = new Pool(getDbConfig());

// Test Prisma connection
let usePrisma = true;
prisma.$connect()
  .then(() => {
    console.log('✅ Prisma Client connected');
    usePrisma = true;
  })
  .catch((error) => {
    console.warn('⚠️  Prisma Client connection failed, using raw SQL fallback');
    console.warn('Error:', error.message);
    usePrisma = false;
  });

export const db = {
  // User operations
  async findUserByEmail(email: string) {
    if (usePrisma) {
      try {
        return await prisma.user.findUnique({ where: { email } });
      } catch (error) {
        usePrisma = false;
      }
    }
    
    const result = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
    return result.rows[0] || null;
  },

  async createUser(data: { email: string; password: string; firstName: string; lastName: string; role?: string }) {
    if (usePrisma) {
      try {
        return await prisma.user.create({
          data: {
            email: data.email,
            password: data.password,
            firstName: data.firstName,
            lastName: data.lastName,
            role: (data.role as any) || 'USER',
          },
          select: {
            id: true,
            email: true,
            firstName: true,
            lastName: true,
            role: true,
          },
        });
      } catch (error) {
        usePrisma = false;
      }
    }

    const id = `user-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const role = data.role || 'USER';
    const result = await pool.query(
      `INSERT INTO users (id, email, password, "firstName", "lastName", role, "isActive", "createdAt", "updatedAt")
       VALUES ($1, $2, $3, $4, $5, $6, true, NOW(), NOW())
       RETURNING id, email, "firstName", "lastName", role`,
      [id, data.email, data.password, data.firstName, data.lastName, role]
    );
    return result.rows[0];
  },

  async updateUserLastLogin(userId: string) {
    if (usePrisma) {
      try {
        return await prisma.user.update({
          where: { id: userId },
          data: { lastLogin: new Date() },
        });
      } catch (error) {
        usePrisma = false;
      }
    }

    await pool.query('UPDATE users SET "lastLogin" = NOW() WHERE id = $1', [userId]);
  },

  async createAuditLog(data: {
    userId?: string;
    action: string;
    entityType: string;
    entityId?: string;
    ipAddress?: string;
    userAgent?: string;
  }) {
    if (usePrisma) {
      try {
        const { createAuditLog } = await import('./audit.util');
        return await createAuditLog(data);
      } catch (error) {
        usePrisma = false;
      }
    }

    const id = `audit-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    await pool.query(
      `INSERT INTO audit_logs (id, "userId", action, "entityType", "entityId", "ipAddress", "userAgent", "createdAt")
       VALUES ($1, $2, $3, $4, $5, $6, $7, NOW())`,
      [id, data.userId || null, data.action, data.entityType, data.entityId || null, data.ipAddress || null, data.userAgent || null]
    );
  },
};

export { prisma };

