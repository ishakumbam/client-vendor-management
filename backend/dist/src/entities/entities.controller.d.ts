import { EntitiesService } from './entities.service';
export declare class EntitiesController {
    private service;
    constructor(service: EntitiesService);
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
