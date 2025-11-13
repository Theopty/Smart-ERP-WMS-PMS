import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service';

@Injectable()
export class HrmService {
  constructor(private prisma: PrismaService) {}

  // TODO: Implement hrm service methods
}
