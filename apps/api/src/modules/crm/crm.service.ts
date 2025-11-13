import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service';

@Injectable()
export class CrmService {
  constructor(private prisma: PrismaService) {}

  // TODO: Implement crm service methods
}
