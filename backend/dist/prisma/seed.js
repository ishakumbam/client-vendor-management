"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
const companies = [
    { name: 'Acme Corporation', type: 'CLIENT', risk: 'STANDARD', taxId: '12-3456789', email: 'contact@acme.com' },
    { name: 'Tech Solutions Inc', type: 'VENDOR', risk: 'STANDARD', taxId: '98-7654321', email: 'info@techsolutions.com' },
    { name: 'Global Retail Corp', type: 'CLIENT', risk: 'ELEVATED', taxId: '45-6789012', email: 'procurement@globalretail.com' },
    { name: 'Security Services LLC', type: 'VENDOR', risk: 'HIGH', taxId: '34-5678901', email: 'contact@security.com' },
    { name: 'Manufacturing Pro', type: 'PARTNER', risk: 'STANDARD', taxId: '56-7890123', email: 'info@mfgpro.com' },
];
async function main() {
    console.log('🌱 Seeding...');
    for (const c of companies) {
        await prisma.entity.create({
            data: { type: c.type, legalName: c.name, riskTier: c.risk, status: 'DRAFT', taxId: c.taxId, email: c.email }
        });
    }
    console.log('✅ Done!');
}
main().catch(console.error).finally(() => prisma.$disconnect());
//# sourceMappingURL=seed.js.map