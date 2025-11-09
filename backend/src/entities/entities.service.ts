import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class EntitiesService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    const data = await this.prisma.entity.findMany({ orderBy: { createdAt: 'desc' } });
    return { data, total: data.length };
  }

  async create(body: any) {
    const data = await this.prisma.entity.create({ data: body });
    return { data };
  }
}
