import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service';

@Injectable()
export class BiService {
  constructor(private prisma: PrismaService) {}

  // TODO: Implement bi service methods
}
