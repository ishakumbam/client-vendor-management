import { PrismaService } from '../prisma/prisma.service';
export declare class EntitiesService {
    private prisma;
    constructor(prisma: PrismaService);
    findAll(): Promise<{
        data: {
            id: string;
            type: string;
            legalName: string;
            taxId: string | null;
            email: string | null;
            riskTier: string;
            status: string;
            industry: string | null;
            createdAt: Date;
            updatedAt: Date;
        }[];
        total: number;
    }>;
    create(body: any): Promise<{
        data: {
            id: string;
            type: string;
            legalName: string;
            taxId: string | null;
            email: string | null;
            riskTier: string;
            status: string;
            industry: string | null;
            createdAt: Date;
            updatedAt: Date;
        };
    }>;
}
