import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { EntitiesModule } from './entities/entities.module';

@Module({
  imports: [PrismaModule, EntitiesModule],
})
export class AppModule {}
