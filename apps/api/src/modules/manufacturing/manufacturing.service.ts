import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service';

@Injectable()
export class ManufacturingService {
  constructor(private prisma: PrismaService) {}

  // TODO: Implement manufacturing service methods
}
