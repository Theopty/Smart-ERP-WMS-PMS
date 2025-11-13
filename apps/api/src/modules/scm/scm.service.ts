import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service';

@Injectable()
export class ScmService {
  constructor(private prisma: PrismaService) {}

  // TODO: Implement scm service methods
}
