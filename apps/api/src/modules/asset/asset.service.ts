import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service';

@Injectable()
export class AssetService {
  constructor(private prisma: PrismaService) {}

  // TODO: Implement asset service methods
}
